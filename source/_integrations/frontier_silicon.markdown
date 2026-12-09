---
description: 如何将 Frontier Silicon 网络收音机集成到 Home Assistant 的说明。
ha_release: '0.40'
ha_domain: frontier_silicon
---

此{% term integration %}为基于 [Frontier Silicon 芯片组]的网络收音机提供支持。基于这些芯片提供产品的制造商包括 Hama、Medion、Silvercrest、Auna、TechniSat、Revo 和 Pinell。这些设备通常使用 OKTIV 或 UNDOK 应用进行控制。

## 支持的型号

Frontier Silicon 被许多不同品牌的收音机制造商使用。

支持的设备包括但不限于：

- Hama：[IR50]、[IR110]、[DIR3110]、[DIR355BT]
- Medion：[Medion 收音机]
- Silvercrest：[SIRD 14 C2（存档网站）]
- Teufel：[Radio 3sixty (2019)]
- Roberts：[Roberts Stream 94i]
- TechniSat：[DIGITRADIO 10 IR] 及其他一些型号
- 来自以下品牌的部分型号：Auna、Revo、Pinell、Como Audio

此{% term integration %}基于 [Roberts Stream 94i] 开发和测试。

如果您的设备受 OKTIV 或 UNDOK 应用支持，那么它也受此集成支持。

## 前提条件

此{% term integration %}支持自动发现您的网络收音机。如果您需要手动设置设备，请提供设备的 IP 地址。某些型号使用单独的端口（2244）进行 API 访问，可以通过访问 `http://[host]:[port]/device` 来验证。

基于 Frontier Silicon 的设备的默认 PIN 码为 1234。您可以（视制造商而定）在以下位置设置设备的 PIN 码：
*MENU 按钮 > Main Menu > System setting > Network > NetRemote PIN setup*

{% include integrations/config_flow.md %}

如果您的设备（友好名称）名为 *badezimmer*，则示例自动化可以如下所示：

```yaml
# Example configuration.yaml automation
alias: "Bathroom Motion Detected"
triggers:
  - trigger: state
    entity_id: binary_sensor.motion_sensor_166d0001171111
    from: "off"
    to: "on"
actions:
  - action: media_player.turn_on
    target:
      entity_id: "media_player.badezimmer"
```

## 截图：

DAB+（Badezimmer）和 Spotify（Küche）概览：
<p class='img'>
<img src='/home-assistant/images/screenshots/frontier_silicon_overview.png' />
</p>

信息对话框概览：
<p class='img'>
<img src='/home-assistant/images/screenshots/frontier_silicon_info_dialog.png' />
</p>

## 移除集成

要移除此集成，请按照标准的集成移除步骤操作。无需额外的步骤。

{% include integrations/remove_device_service.md %}

## 注意事项和限制

{% warning %}

某些较旧的设备可能需要建立会话才能处理请求。底层库会自动检测这一点。始终只有一个用户（会话）控制设备，这意味着一旦 Home Assistant 连接到设备，所有其他会话都将失效。

这使得在这些较旧的设备上几乎无法使用 [UNDOK]，因为 Home Assistant 集成每 30 秒轮询一次设备状态，或通过创建新会话来发出命令。在这种情况下，如果您想使用 UNDOK，则必须禁用此集成。

{% endwarning %}

[Frontier Silicon 芯片组]: https://www.frontiersmart.com/solution/solutions-for-digital-radio/
[Medion 收音机]: https://www.medion.com/de/shop/internetradios
[IR50]: https://support.hama.com/00054840/hama-internetradio-ir50-wifi
[IR110]: https://www.hama.com/00054823/hama-ir110ms-internet-radio-multiroom-app-control-black
[DIR3110]: https://www.hama.com/00054824/hama-dir3110ms-digital-radio-fm-dab-dab+-internet-radio-app-multiroom-white
[MD 87466]: https://www.conrad.com/p/medion-p83302-md-87466-internet-kitchen-radio-dab-fm-aux-internet-radio-dlna-compatible-white-1434428
[Radio 3sixty (2019)]: https://teufel.de/radio-3sixty-2019-105437000
[SIRD 14 C2（存档网站）]: https://web.archive.org/web/20191011141311/https://www.silvercrest-multiroom.de/produkte/stereo-internet-radio/
[Roberts Stream 94i]: https://www.robertsradio.com/en-gb/stream-94i
[DIGITRADIO 10 IR]: https://www.technisat.com/en_XX/DIGITRADIO-10-IR/352-10774-22920/
