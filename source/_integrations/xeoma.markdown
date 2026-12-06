---
description: 在 Home Assistant 中集成来自 Xeoma 服务器的摄像头视频画面的说明
ha_release: 0.62
ha_domain: xeoma
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Xeoma** {% term integration %} 允许您查看来自 [Xeoma](https://felenasoft.com/xeoma) 视频监控服务器的视频画面。

## 配置

要启用 Xeoma 摄像头画面，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
camera:
  - platform: xeoma
    host: http://localhost:10090
```

{% configuration %}
host:
  description: Xeoma 服务器 Web 界面的 URL。
  required: true
  type: string
username:
  description: 用于访问 Xeoma 服务器 Web 界面的用户名。
  required: false
  type: string
password:
  description: 用于访问 Xeoma 服务器 Web 界面的密码。
  required: false
  type: string
new_version:
  description: 如果 Xeoma 服务器版本为 17.5 或更早，则设置为 false。
  required: false
  type: boolean
  default: true
cameras:
  description: 针对单个 Xeoma 摄像头的自定义配置列表。
  required: false
  type: list
  keys:
    image_name:
      description: 在 Xeoma 中为此摄像头配置的 JPEG 图像名称（不含 .jpg 扩展名）。
      required: true
      type: string
    name:
      description: 此摄像头在前端中显示的名称。
      required: false
      type: string
      default: 此摄像头的 `image_name`。
    hide:
      description: 不在 Home Assistant 中显示此摄像头。
      required: false
      type: boolean
      default: false
{% endconfiguration %}

## 完整示例

```yaml
# Example configuration.yaml entry
camera:
  - platform: xeoma
    host: http://localhost:10090
    username: user
    password: secretpassword
    new_version: false
    cameras:
      - image_name: front_porch
        name: Front Porch
      - image_name: back_patio
        hide: true
```

要使用此平台，您必须在至少一个摄像头链中启用 Xeoma Web Server 模块。

此平台将解析 Xeoma Web 界面以查找所有已启用的摄像头，并将它们全部添加到 Home Assistant。您可以使用平台配置隐藏单个摄像头。

每个摄像头的 `image_name` 配置值应与 Xeoma Web Server 配置中提供的名称（位于 _Path to access images_ 下）一致，但需去掉 _.jpg_ 扩展名。
