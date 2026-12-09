---
description: 有关如何在 Home Assistant 中使用 GPSLogger 追踪设备的说明。
ha_release: 0.34
ha_domain: gpslogger
---

此{% term integration %}用于设置与 [GPSLogger](https://gpslogger.app/) 的集成。GPSLogger 是一款开源的 Android 应用，允许用户在 Home Assistant 中更新您的位置。

## 配置

要配置 GPSLogger，您必须通过配置界面中的集成面板进行设置。这将为您提供在移动设备配置（见下文）期间使用的 webhook URL。

## 在智能手机上设置

在您的设备上从 [GitHub](https://github.com/mendhak/gpslogger/releases) 或 [F-Droid](https://f-droid.org/packages/com.mendhak.gpslogger/) 安装适用于 Android 的 GPSLogger。

启动后，进入 **General Options**（常规选项）。启用 **Start on bootup**（开机启动）和 **Start on app launch**（应用启动时开始）。

<p class='img'>
  <img width='300' src='/home-assistant/images/integrations/gpslogger/settings.png' />
  GPSLogger 设置
</p>

进入 **Logging details**（日志详情），禁用 **Log to GPX**（记录到 GPX）。启用 **Log to custom URL**（记录到自定义 URL）。

<p class='img'>
  <img width='300' src='/home-assistant/images/integrations/gpslogger/logging-details.png' />
  日志详情
</p>

启用后，应用会立即带您进入 **Log to custom URL**（记录到自定义 URL）设置。

<p class='img'>
  <img width='300' src='/home-assistant/images/integrations/gpslogger/custom-url.png' />
  记录到自定义 URL 详情
</p>

相关端点以 `/api/webhook/` 开头，并以一串唯一的字符结尾。这由配置界面中的集成面板（已在上面配置）提供。

```text
https://YOUR.DNS.HOSTNAME:PORT/api/webhook/WEBHOOK_ID
```

- 将上述 URL（将 YOUR.DNS.HOSTNAME:PORT 更新为您的详细信息）添加到 **URL** 字段中。
- 强烈建议使用 SSL/TLS。
- 使用 Home Assistant 在互联网上可访问的域名（如果您有静态 IP 地址，则使用公共 IP 地址）。如果您使用从移动设备到家庭网络的常开 VPN，也可以使用本地 IP 地址。
- 仅当您的 Home Assistant 实例使用 443 端口时才移除 `PORT`。否则请将其设置为您正在使用的端口。
- 将以下内容添加到 **HTTP Body**（HTTP 请求体）中：

```text
latitude=%LAT&longitude=%LON&device=%SER&accuracy=%ACC
```

您可以通过将 `device=%SER` 替换为 `device=my_phone` 来更改设备标识符。否则，将使用您手机的序列号。

{% tip %}

如果 GPSLogger 提供了可选参数，您可以将它们附加到 HTTP 请求体中。只添加您的设备实际报告的参数：

- `&battery=%BATT`
- `&speed=%SPD`
- `&direction=%DIR`
- `&altitude=%ALT`
- `&provider=%PROV`
- `&activity=%ACT`

如果 GPSLogger 为数值参数（如 `battery`、`speed`、`direction` 或 `altitude`）发送了空值，webhook 将返回 422 错误。

{% endtip %}

- 检查 **HTTP Headers**（HTTP 请求头）设置是否包含
```text
Content-Type: application/x-www-form-urlencoded
```
- 确保将 **HTTP Method**（HTTP 方法）更改为 `POST`

如果您的电池电量消耗过快，您可以在 **Performance**（性能）下调整 GPSLogger 的性能。

<p class='img'>
  <img width='300' src='/home-assistant/images/integrations/gpslogger/performance.png' />
  性能
</p>

可以从应用中强制发送一个请求，以测试一切是否正常工作。
