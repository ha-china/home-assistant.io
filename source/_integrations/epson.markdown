---
description: 将 Epson 投影仪集成到 Home Assistant 的说明。
ha_release: 0.72
ha_domain: epson
---

**Epson** {% term integration %} 集成（integration）允许您从 Home Assistant 控制 Epson 投影仪。
**在初始配置期间，设备必须处于开机状态。**
当您第一次添加设备时，请先将其开机，然后再按照集成步骤操作。

{% include integrations/config_flow.md %}

## 支持的功能

- 开机/关机
- 设置输入源
- 设置/获取色彩模式，包括高/低灯泡模式
- 增大/减小音量
- 静音/取消静音
- 发送下一曲/上一曲

## 支持的设备

- 支持 ESC/VP21 协议的 Epson 投影仪。

### 已测试的设备

- Epson EH-TW5350
- Epson EH-TW7000
- Epson EH-TW9400W（与 7400/8400/9400(w) 共用同一平台）
- Epson EH-TW3200
- Epson Powerlite W39

## 配置

此集成支持通过局域网（LAN）或串口连接 Epson 投影仪。

### 局域网连接

将投影仪连接到您的局域网，并在提示时输入投影仪的 IP 地址，根据投影仪型号支持的情况选择 HTTP 或 TCP。
可以使用 Epson 的 iProjection 应用来测试连接是否正常。

### 串口连接

通过串口线将投影仪直接连接到 Home Assistant，或者可以使用 ser2net 作为串口到网络的代理。

#### ser2net 配置

可以使用类似下面的 ser2net 配置，将连接到 `/dev/ttyUSB0` 的投影仪暴露在端口 `3629` 上。

```yaml
connection: &con1
  accepter: tcp,3629
  connector: serialdev,/dev/ttyUSB0,9600n81
```

然后可以使用 `socket://<ser2net_ip>:3629` 将投影仪添加到集成中。
