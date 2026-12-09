---
description: 关于如何在 Home Assistant 中集成 IP 摄像头的说明。
ha_release: pre 0.7
ha_domain: generic
---

**Generic Camera** {% term integration %}（集成）允许您将任何 IP 摄像头或其他 URL 集成到 Home Assistant 中。可以使用模板动态生成 URL。

Home Assistant 将通过其服务器提供图像，使您可以在网络外部查看 IP 摄像头。端点为 `/api/camera_proxy/camera.[name]`。

{% include integrations/config_flow.md %}

您必须在 **Still Image URL** 或 **Stream Source URL** 字段中的至少一个输入 URL，其余字段为可选。

URL 字段中允许使用[模板](/home-assistant/docs/templating/)，可用于根据传感器的状态选择不同的图像或对 URL 进行参数化。模板的有效性和网络访问将在配置步骤中进行检查。

{% configuration_basic %}
Still Image URL:
  description: "摄像头提供图像的 URL，例如 `http://192.168.1.21:2112/`。可以是[模板](/home-assistant/docs/templating/)。URL 中允许包含用户名和密码，但如果未提供，则在身份验证期间将使用 `Username` 和 `Password` 设置。必须提供 still_image_url 或 stream_source 中的至少一个。"
Stream Source:
  description: "摄像头提供实时视频流的 URL，例如 `rtsp://192.168.1.21:554/`。可以是[模板](/home-assistant/docs/templating/)。URL 中允许包含用户名和密码，但如果未提供，则在身份验证期间将使用 `Username` 和 `Password` 设置。必须提供 still_image_url 或 stream_source 中的至少一个。请注意，没有 still_image_url 的 stream_source 只有在配置了 [stream 集成](/home-assistant/integrations/stream/)的情况下才能使用。"
Username:
  description: 访问摄像头的用户名。请注意，这同时适用于 still_image_url 和 stream_source。
Password:
  description: 访问摄像头的密码。请注意，这同时适用于 still_image_url 和 stream_source。
More options:
  description: 这些选项仅在特殊情况下需要。
  keys:
    Frame Rate:
      description: 视频流的每秒帧数（FPS）。可能会对网络造成大量流量和/或对摄像头造成沉重负载。
    Verify SSL certificate:
      description: 启用或禁用 SSL 证书验证。设置为 false 以使用仅支持 http 的摄像头，或者您拥有自签名 SSL 证书且尚未安装 CA 证书以启用验证。
    RTSP transport protocol:
      description: "将 RTSP 传输协议设置为 `tcp`、`udp`、`udp_multicast` 或 `http`。"
    Authentication:
      description: "验证请求的类型：`basic` 或 `digest`。"
    Limit refetch to URL change:
      description: 将远程图像的重新获取限制为仅在 URL 更改时进行。仅在使用模板获取远程图像时相关。
    Use wallclock as timestamps:
      description: 重写摄像头的时间戳。这可能有助于解决来自 Wi-Fi 摄像头或某些品牌摄像头（例如 EZVIZ）的播放或崩溃问题。
{% endconfiguration_basic %}

<p class='img'>
  <a href='/home-assistant/examples/google_maps_card/'>
    <img src='/home-assistant/images/integrations/camera/generic-google-maps.png' alt='Screenshot showing Google Maps integration in Home Assistant front end.'>
    示例：Generic 摄像头平台指向动态 Google 地图图像。
  <img src='/home-assistant/images/integrations/camera/generic-google-maps.png' alt='Screenshot showing Google Maps integration in Home Assistant front end.'>
  示例：Generic 摄像头平台指向动态 Google 地图图像。
</p>

## 示例

在本节中，您可以找到一些如何使用此摄像头平台的实际示例。

### 来自美国国家气象局的天气图

您可以将来自网络的 GIF 显示为静态图像。

- Still Image URL: `https://radar.weather.gov/ridge/standard/CONUS_0.gif`

### 本地图像

您可以使用此平台显示静态图像。只需将图像放在此处：`/config/www/your_image.png`

- Still Image URL: `https://127.0.0.1:8123/local/your_image.png`

### 来自仅支持 HTTP 的摄像头的图像

要访问仅可通过 HTTP 使用的摄像头，您必须关闭 SSL 验证。

- Still Image URL: `http://example.org/your_image.png`

### 实时视频流

要使用 [stream](/home-assistant/integrations/stream/) 集成访问同时具有快照和实时视频流 URL 的摄像头。

- Still Image URL: `http://194.218.96.92/jpg/image.jpg`
- Stream Source: `rtsp://user:pass@194.218.96.92:554`

如果摄像头只有实时视频流 URL 而没有快照 URL，[stream](/home-assistant/integrations/stream/) 集成也可以从实时视频流 URL 生成静态图像。

- Stream Source: `rtsp://user:pass@194.218.96.92:554`

### 摄像头的受保护访问

要访问需要受保护访问才能获取静态图像或实时视频流的摄像头（在我的情况下是 HIK）。

- Still Image URL: `http://192.168.1.100/ISAPI/Streaming/Channels/101/picture`
- Stream Source: `rtsp://USERNAME:PASSWORD@192.168.1.100:554/Streaming/Channels/102`
- Verify SSL: `false`
- Username: `user`
- Password: `pass`
- Authentication: `digest`
