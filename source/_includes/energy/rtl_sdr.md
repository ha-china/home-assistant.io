在美国和加拿大，许多电表、燃气表和水表使用 [AMR（自动抄表）](https://en.wikipedia.org/wiki/Automatic_meter_reading) 或 [ERT（编码器收发器）](https://en.wikipedia.org/wiki/Encoder_receiver_transmitter) 协议以无线方式广播其读数。您可以使用廉价的 [RTL-SDR](https://en.wikipedia.org/wiki/RTL-SDR) USB 电视棒接收这些广播，并使用 [rtlamr](https://github.com/bemasher/rtlamr)（一种用于这些协议的开源接收器）进行解码。

社区项目 [rtlamr2mqtt](https://github.com/allangood/rtlamr2mqtt) 将此方案打包成一个 Home Assistant 附加组件，通过 MQTT 发现自动发布您的仪表读数，无需与仪表进行任何物理连接即可在 Home Assistant 中使用这些读数。

此方法适用于美国和加拿大公用事业公司普遍部署的许多 Itron、Badger 及其他兼容 AMR 的仪表，但兼容性因仪表型号和地区而异，且部分仪表使用加密。请查看 [rtlamr wiki](https://github.com/bemasher/rtlamr/wiki/Compatible-Meters)，确认您所用的具体仪表类型是否受支持。
