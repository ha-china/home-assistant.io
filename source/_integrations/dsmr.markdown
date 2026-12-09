---
description: 将 DSMR 智能电表集成到 Home Assistant 中的说明。
ha_release: 0.34
ha_domain: dsmr
---

这是一个适用于符合 DSMR（Dutch Smart Meter Requirements，荷兰智能电表要求）标准的比利时、荷兰、卢森堡和瑞典智能电表的传感器平台，这些电表也被称为“Slimme meter”或“P1 poort”。此集成不支持带有“HAN 端口”的瑞典电表。

- 目前通过 Nigel Dokter 开发的 [dsmr_parser](https://github.com/ndokter/dsmr_parser) 模块支持 DSMR V2.2、V3、V4、V5、比利时 V5 变体、卢森堡 V5 变体（Smarty）、瑞典 V5 变体以及 EasyMeter Q3D（德国）。
- 有关 DSMR 的官方信息，请参阅：[DSMR 文档](https://www.netbeheernederland.nl/dossiers/slimme-meter-15)
- 有关 P1 端口的官方信息，请参阅：[P1 Companion Standard](https://www.netbeheernederland.nl/sites/default/files/2024-02/dsmr_5.0.2_p1_companion_standard.pdf)
- 有关非官方的硬件连接示例，请参阅：[Domoticx](http://domoticx.com/p1-poort-slimme-meter-hardware/)
- 有关瑞典变体的官方信息，请参阅：[瑞典规范](https://www.energiforetagen.se/globalassets/energiforetagen/det-erbjuder-vi/kurser-och-konferenser/elnat/branschrekommendation-lokalt-granssnitt-v2_0-201912.pdf)。
- 有关 E.ON 匈牙利变体的官方信息，请参阅：[E.ON 匈牙利 P1 端口规范](https://www.eon.hu/content/dam/eon/eon-hungary/documents/Lakossagi/aram/muszaki-ugyek/P1_port_felhasznaloi_interfesz_felhasznaloi_tajekoztato_%2020240702.pdf)
- 有关 RFXCOM 硬件，请参阅 [RFXtrx 用户指南第 19 章](https://rfxcom.com/download/RFXtrx_User_Guide.pdf)，了解支持的 P1 智能电表连接方式。

<p class='img'>
<img src='/home-assistant/images/screenshots/dsmr.png' />
</p>

### 配置

- 对于比利时电表，请选择 DSMR 版本 `5B`
- 对于荷兰电表，请选择 DSMR 版本 `2.2`、`4` 或 `5`
- 对于卢森堡电表，请选择 DSMR 版本 `5L`
- 对于瑞典电表，请选择 DSMR 版本 `5S`
- 对于 EasyMeter Q3D，请选择 DSMR 版本 `Q3D`
- 对于 E-ON 匈牙利电表（以及大多数其他匈牙利电表），请选择 DSMR 版本 `5EONHU`

### 选项

要配置 DSMR 集成的选项，请前往 {% my integrations title="**设置** > **设备与服务**" %}，并在 DSMR 卡片上按 **选项**。

#### 更新间隔时间

通常，智能电表每 5-10 秒发送一次新数据。此值定义了实体（entity）更新之间的最小时间间隔（以秒为单位）。将此值设置为 0 将在每次从智能电表接收到数据时更新实体。

{% important %}
减少默认的更新间隔时间会增加生成的事件数量，并可能使系统被事件淹没。
{% endimportant %}

### 支持的电表

此集成已知适用于以下电表：

- Iskra ME382 / MT382（DSMR 2.2）
- ISKRA AM550（DSMR 5.0）
- Landis+Gyr E350（DSMR 4）
- Landis+Gyr E360（DSMR 5）*
- Landis+Gyr ZCF110 / ZM F110（DSMR 4.2）
- Kaifa E0026
- Kaifa MA304C（DSMR 4.2）
- Kamstrup 382JxC（DSMR 2.2）
- Sagemcom XS210 ESMR5
- Sagemcom T211
- Sagemcom MA304
- Ziv E0058 ESMR5
- EasyMeter Q3D

备注：  
\* E360 需要专用的 P1 线缆，多家网店有专门针对 E360 出售此类线缆。
### M-Bus 支持

智能电表可以有多个子设备，也称为 [M-Bus](https://m-bus.com/) 设备。
对于 <abbr title="Dutch smart meter requirement">DSMR</abbr> 5B 版本，已添加对水和燃气 M-Bus 设备的支持。这意味着您的 <abbr title="Dutch smart meter requirement">DSMR</abbr> 电表上最多可以有 4 个子设备。
以前仅支持 1 个燃气表，现在支持多个燃气表和水表。

### 比利时 DSMR 5B 诊断

比利时 DSMR 5B 电表可以提供额外的诊断信息，包括 P1 版本、电表标识符、电闸位置和电表文本消息。当这些字段存在于电表报文中时，燃气 M-Bus 设备还可以公开其设备类型、表标识符和阀门位置。

这些额外的静态诊断实体默认处于禁用状态。要使用其中某个实体，请前往 **设置** > **设备与服务** > **DSMR Smart Meter**，选择该设备，并在其设置中启用该实体。可用实体取决于首次成功接收到的报文中包含的字段。

#### 历史月度最大需量

如果比利时 DSMR 5B 电表提供历史最大需量缓冲区，则 **历史月度最大需量** 传感器会以 kW 为单位显示最近一个已完成月份的峰值功率。其 `monthly_peaks` 属性包含可用的月度记录，包括月份、以 kW 为单位的峰值功率以及峰值发生的时间。

例如：

```yaml
monthly_peaks:
  - month: "2025-09"
    peak: 3.175
    occurred: "2025-09-28T16:15:00+00:00"
  - month: "2025-10"
    peak: 3.277
    occurred: "2025-10-29T16:30:00+00:00"
```

`occurred` 时间戳包含其时区偏移量。这是一个传感器，其属性中包含月度峰值列表，而不是每个月一个单独的传感器。可用月份数量取决于电表的数据；无效的占位记录会被排除。此集成不会从 Home Assistant 自身的统计信息中重建缺失的峰值。

### 连接到电表

可以通过 USB 转串口连接器直接连接到电表，或通过串口转网络代理进行连接。
有关将 RFXtrx433XL 或 RFX433 连接到 P1 智能电表的详细信息，请参阅 [RFXtrx 用户指南第 19 章](https://rfxcom.com/download/RFXtrx_User_Guide.pdf)。

#### USB 串口转换器：

- 廉价（Banggood/ebay）通用 PL2303
- [SOS Solutions](https://www.sossolutions.nl/slimme-meter-kabel)
- [AliExpress](https://nl.aliexpress.com/item/32945187155.html)

Docker 用户必须通过在运行命令中添加 `--device /dev/ttyUSB21:/dev/ttyUSB21` 来允许 Docker 访问 USB 转串口转换器：

```hass
$ docker run --device /dev/ttyUSB0:/dev/ttyUSB0 -d --name="home-assistant" -v /home/USERNAME/hass:/config -v /etc/localtime:/etc/localtime:ro --net=host {{ site.installation.container }}
```

#### 串口转网络代理：

- [ser2net](https://ser2net.sourceforge.net)
- [Smart Meter bridge](https://github.com/legolasbo/smartmeterBridge)
- [WIZnet WIZ110SR](https://www.wiznet.io/product-item/wiz110sr/)
- [esp8266 SmartMeter (Poluket)](https://www.domohab.be/categorie-produit/passerelle/)（为 DSMR5 / ESMR5 电表创建）
- [Smart Gateways NL](https://smartgateways.nl/)

DIY 解决方案（基于 ESP8266）：
- [esp8266_p1meter (daniel-jong)](https://github.com/daniel-jong/esp8266_p1meter)（在 ESP8266 上解析并发布到 MQTT）
- [DSMR reader for ESPHome (mmakaay)](https://github.com/mmakaay/dsmr-reader-for-esphome)
- [p1-esp8266 (DavyLandman)](https://github.com/DavyLandman/p1-esp8266)（将 ESP8266 变成串口转发器）
- [Simple DSMR P1 Meter (maximevince)](https://github.com/maximevince/Simple-DSMR-P1-meter)


{% include integrations/config_flow.md %}

ser2net 3.x.x 的可选配置示例：

```sh
# Example /etc/ser2net.conf for proxying USB/serial connections to DSMRv4 smart meters
2001:raw:600:/dev/ttyUSB0:115200 NONE 1STOPBIT 8DATABITS XONXOFF LOCAL -RTSCTS
```
或
```sh
# Example /etc/ser2net.conf for proxying USB/serial connections to DSMRv2.2 smart meters
2001:raw:600:/dev/ttyUSB0:9600 EVEN 1STOPBIT 7DATABITS XONXOFF LOCAL -RTSCTS
```

ser2net 4.x.x 的可选配置示例：

```sh
# Example /etc/ser2net.yaml for proxying USB/serial connections to DSMRv4 smart meters
connection: &con0096
    accepter: tcp,2001
    enable: on
    options:
      banner: *banner
      kickolduser: true
      telnet-brk-on-sync: true
    connector: serialdev,
              /dev/ttyUSB0,
              115200n81,local
```

Smart Meter Bridge 的可选配置示例：
```yml
serial_port: "/dev/ttyUSB0"
dsmr_version: "4"
server:
  port: 9988
```

### 技术概述

DSMR 是荷兰智能电表必须遵守的标准。它规定智能电表必须通过串口每 10 秒（对于 DSMR 5.0 设备为每秒）发送一次“报文”（telegram）。

此报文的内容因版本而异，但通常由包含“obis”（Object Identification System，对象标识系统，即某个值的数字 ID）的行以及随后的值和单位组成。

比利时、卢森堡和瑞典的智能电表提供的报文内容大体相同。

此模块使用 `dsmr_parser` 模块设置一个异步读取循环，该循环等待完整的报文，对其进行解析，并将其作为 `obis`/对象映射的字典放入异步队列中。每个值的数值和单位可以从对象的属性中读取。由于每个 DSMR 版本的 `obis` 都是已知的，因此此集成的实体是在引导（bootstrap）期间创建的。

另一个循环（DSMR 类）会读取报文队列，存储/缓存最新的报文，并通知实体报文已更新。
