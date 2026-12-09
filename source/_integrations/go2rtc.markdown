---
description: 在 Home Assistant 中设置 go2rtc 的说明。
ha_release: 2024.11
ha_domain: go2rtc
related:
  - docs: /installation/
---

go2rtc 是一个开源项目，提供支持 RTSP、WebRTC、HomeKit、FFmpeg、RTMP 等格式的摄像头流媒体应用。**go2rtc** {% term integration %} 集成会连接到一个 go2rtc 实例，并为您的所有摄像头提供 WebRTC 代理。要了解更多关于 go2rtc 的信息，请参阅[该项目的 GitHub 页面](https://github.com/AlexxIT/go2rtc/)。

如果您使用的是 [`default_config`](/home-assistant/integrations/default_config/)，并且通过以下安装类型之一运行 Home Assistant，则 go2rtc 集成将自动完成设置，您无需进行任何操作：

- {% term "Home Assistant Operating System" %}
- {% term "Home Assistant Container" %}

## 配置

该集成是 [`default_config`](/home-assistant/integrations/default_config/) 的一部分。

可以使用以下 YAML 选项：

{% configuration %}
debug_ui:
  required: false
  description: 启用 go2rtc 的 UI，有助于调试 WebRTC 问题。`debug_ui` 只应在调试期间启用，因为它会暴露端口 11984。
  default: false
  type: boolean
username:
  required: false
  description: 访问调试 UI 时用于身份验证的用户名。启用 `debug_ui` 时必填。
  type: string
password:
  required: false
  description: 访问调试 UI 时用于身份验证的密码。启用 `debug_ui` 时必填。
  type: string
url:
  required: false
  description: 自托管 [go2rtc](https://github.com/AlexxIT/go2rtc/) 服务器的 URL
  type: string
{% endconfiguration %}

如果您使用的是由 Home Assistant 管理的 go2rtc 服务器，请注意，为避免端口冲突，所有端口相比默认端口设置都添加了前缀 `1`：
- Api 端口 `1984` 变为 `11984`
- WebRTC 端口 `8555` 变为 `18555`

{% warning %}

`debug_ui` 只应在调试期间启用，因为它会暴露端口 11984。
请在调试完成后立即禁用 `debug_ui`。

{% endwarning %}

### 示例

使用自托管实例：

```yaml
go2rtc:
  url: http://my-go2rtc-instance:1984
```

启用带身份验证的调试 UI：

```yaml
go2rtc:
  debug_ui: true
  username: your_username
  password: your_password
```
