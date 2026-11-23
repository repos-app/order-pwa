// Existing platform-admin console enhancement. No new public endpoint or
// credentials; PLATFORM_ADMIN_TOKEN is read from the existing login field.
(function(){
  'use strict';
  const api='https://izakanpai-api.izakanpai.workers.dev';
  const $=id=>document.getElementById(id);
  const esc=value=>String(value==null?'':value).replace(/[&<>"']/g,
    ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const choices={
    status:[['unreviewed','未確認'],['investigating','調査中'],
      ['known_issue','既知の問題'],['no_issue','問題なし'],['resolved','解決済み']],
    reason:[['none','未指定'],['network_environment','端末・ネットワーク環境'],
      ['transient_external','一時的な外部障害'],
      ['expected_rejection','仕様上の正常な拒否'],['app_defect','アプリの不具合'],
      ['other','その他（確認済み）']],
  };
  let offset=0,groups=[],sequence=0;
  function optionList(kind,selected){
    return '<select class="triage-'+kind+'" aria-label="'+(kind==='status'?'確認状態':'原因分類')+'">'+
      choices[kind].map(([value,label])=>'<option value="'+esc(value)+'"'+
        (selected===value?' selected':'')+'>'+esc(label)+'</option>').join('')+'</select>';
  }
  function metric(title,value,hint){
    return '<div class="card"><strong>'+Number(value||0).toLocaleString('ja-JP')+
      '</strong><span class="label">'+esc(title)+'</span><p>'+esc(hint)+'</p></div>';
  }
  function reset(){
    sequence++;offset=0;groups=[];
    $('errorTriageRows').innerHTML='';$('errorTriageSummary').innerHTML='';
    $('errorTriageStatus').textContent='未取得';
    $('errorTriageStatus').className='status off';
    $('errorTriageNote').textContent='未取得です。';
    $('errorTriagePrev').disabled=true;
    $('errorTriageNext').disabled=true;
  }
  async function request(action,parameters){
    const token=$('adminToken').value.trim();
    if(!token||$('details').classList.contains('hidden'))throw Error('not_authenticated');
    const response=await fetch(api,{method:'POST',
      headers:{'content-type':'application/json'},
      body:JSON.stringify({action,adminToken:token,...parameters})});
    const data=await response.json();
    if(!response.ok||data?.ok!==true)throw Error(data?.error||'diagnostic_unavailable');
    return data;
  }
  function render(data){
    if(data.readOnly!==true||data.scope!=='platform_operator'||
      !Array.isArray(data.groups)||data.groups.length>50||!data.summary)
      throw Error('invalid_diagnostic_response');
    offset=data.offset;groups=data.groups;
    const s=data.summary;
    $('errorTriageStatus').textContent='取得済み';
    $('errorTriageStatus').className='status ok';
    $('errorTriageSummary').innerHTML=
      metric('受信した失敗ログ',s.events,'同じ障害が複数行になる場合があります')+
      metric('エラーパターン',s.signatures,'店舗・操作・コード別の組合せ')+
      metric('未確認',s.unreviewed,'まだ判定していないパターン')+
      metric('監視除外',s.excluded,'ログを残し自動調査のみ除外');
    $('errorTriageNote').textContent='直近'+data.days+'日間のControl D1受信ログ。全'+
      s.signatures+'パターン中 '+(groups.length?offset+1:0)+'〜'+(offset+groups.length)+
      '件を表示。判定の保存には行末の保存ボタンを使用してください。';
    $('errorTriagePrev').disabled=offset<=0;
    $('errorTriageNext').disabled=offset+50>=Number(s.signatures||0);
    $('errorTriageRows').innerHTML=groups.length?
      '<table class="usage-table" style="min-width:1100px"><thead><tr>'+
      '<th>最終受信 UTC</th><th>店舗 / 記録元</th><th>機能・操作</th>'+
      '<th>エラーコード</th><th>件数</th><th>確認状態</th><th>原因</th>'+
      '<th>監視除外</th><th>判定</th></tr></thead><tbody>'+
      groups.map((r,i)=>'<tr data-row="'+i+'"><td>'+esc(r.last_at)+'</td>'+
        '<td>'+esc(r.store_id)+' / '+esc(r.source)+'</td>'+
        '<td>'+esc(r.feature)+' / <code>'+esc(r.operation)+'</code></td>'+
        '<td><code>'+esc(r.error_code)+'</code></td>'+
        '<td>'+esc(r.occurrences)+'</td>'+
        '<td>'+optionList('status',r.review_status)+'</td>'+
        '<td>'+optionList('reason',r.reason_code)+'</td>'+
        '<td><input type="checkbox" class="triage-excluded" aria-label="自動調査から除外"'+
          (Number(r.monitor_excluded)===1?' checked':'')+'></td>'+
        '<td><button class="btn sec triage-save" type="button" data-index="'+i+
          '">保存</button></td></tr>').join('')+'</tbody></table>':
      '<div class="empty">該当する失敗ログはありません。未送信ログや期間外のログは含みません。</div>';
  }
  async function load(nextOffset=0){
    const storeId=$('errorTriageStore').value.trim().toLowerCase();
    if(storeId&&!/^[a-z0-9][a-z0-9-]{0,31}$/.test(storeId)){
      $('errorTriageNote').textContent='店舗IDの形式が正しくありません。';return;
    }
    const call=++sequence;
    $('errorTriageLoadBtn').disabled=true;
    $('errorTriageStatus').textContent='取得中';
    try{
      const data=await request('getOperationalErrorTriage',{
        days:Number($('errorTriageDays').value),storeId,
        source:$('errorTriageSource').value,offset:nextOffset});
      if(call===sequence)render(data);
    }catch(error){
      if(call!==sequence)return;
      $('errorTriageStatus').textContent='取得失敗';
      $('errorTriageStatus').className='status off';
      $('errorTriageNote').textContent='取得できませんでした。ログイン、Control D1のスキーマ、Workerの状態を確認してください。';
    }finally{if(call===sequence)$('errorTriageLoadBtn').disabled=false;}
  }
  async function save(index,button){
    const group=groups[index],row=button.closest('tr');
    if(!group||!row)return;
    const status=row.querySelector('.triage-status').value;
    const reasonCode=row.querySelector('.triage-reason').value;
    const monitorExcluded=row.querySelector('.triage-excluded').checked;
    if(monitorExcluded&&(status==='unreviewed'||reasonCode==='none')){
      $('errorTriageNote').textContent='監視対象から除外するには、確認状態と原因を指定してください。';return;
    }
    button.disabled=true;button.textContent='保存中';
    try{
      await request('setOperationalErrorTriage',{
        storeId:group.store_id,source:group.source,feature:group.feature,
        operation:group.operation,errorCode:group.error_code,
        status,reasonCode,monitorExcluded});
      await load(offset);
      $('errorTriageNote').textContent='判定を保存しました。監視除外後も過去ログは残ります。';
    }catch(error){
      $('errorTriageNote').textContent='判定の保存に失敗しました。認証・通信・入力値を確認してください。';
    }finally{button.disabled=false;button.textContent='保存';}
  }
  $('errorTriageLoadBtn').addEventListener('click',()=>load(0));
  $('errorTriagePrev').addEventListener('click',()=>load(Math.max(0,offset-50)));
  $('errorTriageNext').addEventListener('click',()=>load(offset+50));
  $('errorTriageRows').addEventListener('click',event=>{
    const button=event.target.closest('.triage-save');
    if(button&&$('errorTriageRows').contains(button))save(Number(button.dataset.index),button);
  });
  $('errorTriageRows').addEventListener('change',event=>{
    if(!event.target.matches('.triage-status'))return;
    const row=event.target.closest('tr');
    if(!row)return;
    if(event.target.value==='no_issue')row.querySelector('.triage-excluded').checked=true;
    else if(event.target.value==='unreviewed'){
      row.querySelector('.triage-excluded').checked=false;
      row.querySelector('.triage-reason').value='none';
    }
  });
  $('clearBtn').addEventListener('click',reset);
  $('loadBtn').addEventListener('click',reset);
})();
