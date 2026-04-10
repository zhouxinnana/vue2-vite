// ArrayBuffer转str
// function ab2str(data) {
//   return new Promise(resolve => {
//     const fr = new FileReader();
//     fr.onload = e => resolve(e.target.result);
//     fr.readAsText(new Blob([data]), "UTF-8");
//   });
// }

export async function downloadFile({ data, headers }) {
  // todo 增加后端报错时的错误捕获
  // 通过 content-disposition 获取文件名称
  const fileName =
    /.*filename=(.*)/i.exec(headers["content-disposition"])?.[1] || "下载";
  // 开始下载
  const a = document.createElement("a");
  a.href = (window.URL || window.webkitURL).createObjectURL(
    new Blob([data], {
      type: headers["content-type"],
    })
  );
  a.download = decodeURIComponent(fileName);
  a.dispatchEvent(new MouseEvent("click"));
}