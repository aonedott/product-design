// Copyright (C) 2026 aonedott
// SPDX-License-Identifier: GPL-3.0-or-later
// Links to AQA's own 7552 papers, and the banner shown until a paper has been imported. No AQA files or wording are kept here.
{
const F='https://www.aqa.org.uk/files/',P=F+'sample-papers-and-mark-schemes.',R=F+'resources.design-and-technology.';
// [name, Paper 1, Paper 1 mark scheme, Paper 2, Paper 2 mark scheme]
const PAPERS=[
['June 2025',F+'fHDU1dLPgDwvQhfFoKmPr4/b599f41e4dcd826a22d70ce35da9b126d7a31de4.pdf',F+'2vT3LmcUzNO62qpl9Hvxoh/184618587718fe2ab21eced477b9d074374c4b2c.pdf',F+'fHDU1dLPgDwvQhfFoKmUV8/5abf0372a80cedebeaf1fae45b03ac88d6127d1a.pdf',F+'fHDU1dLPgDwvQhfFoKmRaK/49f14039a4c01d0e01e064084ba9c0af5d5ae7e6.pdf'],
['June 2024',P+'2024.June.AQA-75521-QP-JUN24_PDF/ce8649ff1f18bfba4f87aba7c2943698c94fdd0c.pdf',P+'2024.June.AQA-75521-MS-JUN24_PDF/e948767cfb6042b1d0513ceea364c824685c637c.pdf',P+'2024.June.AQA-75522-QP-JUN24_PDF/c48d1d7ba639b56318bbd585f3e0a33260266acb.pdf',P+'2024.June.AQA-75522-MS-JUN24_PDF/59cf109697c4b52ae950cc975ee0a5d00c07a32c.pdf'],
['June 2023',P+'2023.june.AQA-75521-QP-JUN23-CR_PDF/9a4b945a8f5363ba6f6626dfa1af99d655c7ac93.pdf',P+'2023.june.AQA-75521-MS-JUN23_PDF/db94205d8721fbddbca638fd2b402ff8647c7fb1.pdf',P+'2023.june.AQA-75522-QP-JUN23_PDF/60fa25221cf09c9aca2323cf6b0e4d94a13f6343.pdf',P+'2023.june.AQA-75522-MS-JUN23_PDF/c9162b9c0c0c6a50e4859a561805bac82be36764.pdf'],
['June 2022',P+'2022.june.AQA-75521-QP-JUN22_PDF/479d97c69dc4e34c62c8ccc4eddfee7c87cff820.pdf',P+'2022.june.AQA-75521-MS-JUN22_PDF/b87fb21f522a4d896133fc236ed0b0558bf6c8fe.pdf',P+'2022.june.AQA-75522-QP-JUN22_PDF/3a74b8d64909cce7a43ecec66330ce0fe19bd66d.pdf',P+'2022.june.AQA-75522-MS-JUN22_PDF/182d576ed208d5aa08b363b54ab5ec288b7e3277.pdf'],
['November 2021',P+'2021.november.AQA-75521-QP-NOV21_PDF/87769a53c81c2c51cfc707ce49010ffb4e844335.pdf',P+'2021.november.AQA-75521-MS-NOV21_PDF/cea30722b43403de1204c44d3f2d3f87f9e61400.pdf',P+'2021.november.AQA-75522-QP-NOV21_PDF/e5013329cc7b90062d43c6c514b1077e549d5ce1.pdf',P+'2021.november.AQA-75522-MS-NOV21_PDF/c45b4f0f4c5cf838d1ff47eb8aaa79ad73d9be6d.pdf'],
['November 2020',P+'2020.november.AQA-75521-QP-NOV20_PDF/6adb4ee80b72cdd7d38a6ac2383e4bf67a589f22.pdf',P+'2020.november.AQA-75521-W-MS-NOV20_PDF/9ca46ba387e4f726b03b5e74cd50354a538c8a5d.pdf',P+'2020.november.AQA-75522-QP-NOV20_PDF/0901821537be944e55b4b04a7f5e88bc65fbc4f1.pdf',P+'2020.november.AQA-75522-W-MS-NOV20_PDF/fe6c3f06b354c30f77438ea44ad8a954fd08c3f2.pdf'],
['Specimen',R+'AQA-75521-SQP-CR_PDF/24be4078b2daa33aa564efdae3fd56c56e3ef3bc.pdf',R+'AQA-75521-SMS_PDF/7e1a6fd3284f70cd57bc1fbe8b68b8d249478cc3.pdf',R+'AQA-75522-SQP-CR_PDF/2db1336b72c7fcbfdffe142747791f1e8300f9c5.pdf',R+'AQA-75522-SMS_PDF/d5d46a9ebbfea276908b696e336bc738b08be46e.pdf']];
const GROUPS=['Paper 1','Paper 1 mark schemes','Paper 2','Paper 2 mark schemes'];
window.PPLINKS=el=>{el.innerHTML=`<section class="ppl"><h3>Download from AQA</h3><p class="sub">Save a paper and its mark scheme to your computer, then import both. Each link opens the PDF on AQA's site.</p><div class="ppg">${GROUPS.map((g,i)=>`<div><h4>${g}</h4><ul>${PAPERS.map(p=>`<li><a href="${p[i+1]}" target="_blank" rel="noopener" aria-label="${g}, ${p[0]} (PDF, opens in a new tab)">${p[0]}</a></li>`).join('')}</ul></div>`).join('')}</div><p class="sub">The November 2020 and 2021 papers have June printed on them. AQA's page has no 2019 papers. AQA plans to publish the 2026 papers on 9 July 2027.</p></section>`};
// ---------- banner. aqa7552-pp holds the number of papers imported; papers.js fires pp-change when it changes
const bar=document.createElement('div');bar.className='ppbar';bar.hidden=true;
bar.innerHTML=`<div class="w"><p>You haven't uploaded any past papers. Upload one to access practice questions.</p><a class="btn" href="#past">Upload past papers</a></div>`;
document.querySelector('header').after(bar);
const show=()=>{let n=0;try{n=Number(localStorage.getItem('aqa7552-pp')||0)}catch{}const h=location.hash.slice(1);bar.hidden=n>0||h==='past'||h==='dive'};
for(const e of ['hashchange','pp-change','storage'])addEventListener(e,show);show();
}
