PhotoSwipe 5.4.4 是从 `photoswipe` npm 包引入的。

网站使用的文件：

- `source/javascripts/photoswipe/photoswipe-lightbox.esm.min.js`
- `source/javascripts/photoswipe/photoswipe.esm.min.js`
- `source/stylesheets/photoswipe/photoswipe.css`

PhotoSwipe 采用 MIT 许可证授权。请参阅本目录中的 `LICENSE` 以及 `source/stylesheets/photoswipe/LICENSE` 中的样式表副本。

要将 PhotoSwipe 更新到较新的已审核版本，请将 `5.4.4` 替换为目标版本并运行：

```bash
VERSION=5.4.4
TMP_DIR=/tmp/photoswipe-${VERSION}
npm pack photoswipe@${VERSION} --pack-destination /tmp
mkdir -p ${TMP_DIR} source/javascripts/photoswipe source/stylesheets/photoswipe
tar -xzf /tmp/photoswipe-${VERSION}.tgz -C ${TMP_DIR}
cp ${TMP_DIR}/package/dist/photoswipe-lightbox.esm.min.js \
  source/javascripts/photoswipe/photoswipe-lightbox.esm.min.js
cp ${TMP_DIR}/package/dist/photoswipe.esm.min.js \
  source/javascripts/photoswipe/photoswipe.esm.min.js
cp ${TMP_DIR}/package/dist/photoswipe.css \
  source/stylesheets/photoswipe/photoswipe.css
cp ${TMP_DIR}/package/LICENSE source/javascripts/photoswipe/LICENSE
cp ${TMP_DIR}/package/LICENSE source/stylesheets/photoswipe/LICENSE
```

更新文件后，请更新 `source/javascripts/image-lightbox.js` 中的 `lightboxVersion`。
