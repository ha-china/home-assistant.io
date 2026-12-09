---
description: 图像上传集成用于在 Home Assistant 中处理图像资源。
ha_release: 0.115
ha_domain: image_upload
---

**图像上传** {% term integration %} 允许 Home Assistant 处理 Home Assistant 中的图像资源，例如系统账户的个人头像。

上传的图像也可以在媒体浏览器中查看。

## 配置

除非你已禁用或从配置中移除 [`default_config:`](/home-assistant/integrations/default_config/) 行，否则此集成默认启用。

如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
image_upload:
```
