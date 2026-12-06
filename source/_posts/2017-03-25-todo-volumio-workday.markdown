---
title: "Home Assistant 0.41：Tado、Volumio、Workday、改进的 Plex"
description: "改进的 Plex 媒体播放器、带过滤功能的组件概览、Tado 和 Volumio 平台"
date: 2017-03-25 08:04:05 +0000
date_formatted: "March 25, 2017"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-03-0.41/social.png
---

欢迎来到 0.41。过去两周发生了很多事情，不仅在代码方面，在 Home Assistant 的社区方面也是如此。[Paulus][@balloob] 接受了 [OpenSourceCraft] 的[采访][interview]，[Fabian][@fabaff] 在 [Chemnitzer Linux Tage][clt] 上举办了一场[工作坊][workshop]，而且我们现在成为了一个获奖的开源项目（我会在另一篇博客文章中介绍这一点）。

## Plex
[@JesseWebDotCom] 对 [Plex][plex] 媒体播放器平台进行了大量修改，包括更好的元数据支持、新的配置选项、改进的控制功能以及对不可控制客户端的支持。

## 组件概览
[组件][components]概览现在支持搜索/过滤功能。这可以让您更快地找到所需的组件/平台。再次感谢 [@bdurrer]。

## 更新日志
0.40 引入的新版更新日志格式会提供指向相关 pull request 的链接。我们的发布说明不会涵盖所有内容，但我们认为这一改进会让查找变更细节变得更加容易。

## 新平台/组件

- 支持 [Tado][tado] 气候设备（[@wmalgadey]）
- 新增 [Volumio][volumio] 媒体播放器（[@jslove]）
- [Workday][workday] 传感器（[@BastianPoe]）

## 不向后兼容的变更

- [Kodi 通知][kodi]平台已迁移为异步，并且其配置与 Kodi 媒体播放器平台保持同步（[#6497]）。
- [Music Player Daemon][mpd]（MPD）平台中，`location` 被替换为 `name`（[#6553]）。
- 移除了事件装饰器（[#6634]）。
- 更改了 [Emby 媒体播放器][emby]平台以避免名称冲突（[#6664]）。
- 许多地方的功率和能量单位已更新。此变更主要影响 `switch` 平台（[#6212]）。
- 如果设置为 `auto`，[MQTT][mqtt] 实现将自动使用内置的证书（[#6707]）。
- 移除了 [Android IP Webcam][android] 的自动发现（[#6528]）。
- 前端现在使用 [Shadow DOM][shadow]，这可能会破坏您的自定义面板（[#228](https://github.com/home-assistant/home-assistant-polymer/issues/228)）。

## 如果您需要帮助...
...请随时使用我们非常活跃的[论坛][forum]，或加入我们的[聊天][discord]。发布说明已启用评论功能，但更建议您使用上述沟通渠道。谢谢。

## 报告问题
遇到了此版本引入的问题？请在我们的[问题跟踪器][issue]中报告。请确保填写问题模板中的所有字段。

<!--more-->
## 所有变更

- 修复 Android 摄像头自动发现设置的 bug（[@pvizeli] - [#6510]）
- Insteon 库（[@craigjmidwinter] - [#6505]）
- 更新到 Pyunifi 2.0（[@finish06] - [#6490]）
- Insteon 库（[@craigjmidwinter] - [#6505]）
- 不允许向无效的 iOS 目标发送（[@robbiet480] - [#6115]）
- 修复 rpi_rf 清理的 bug（[@pvizeli] - [#6513]）
- 将 LICENSE.md 包含在 tarball 中（[@bachp] - [#6514]）
- Android 摄像头更好的错误处理 / 升级库至 0.4（[@pvizeli] - [#6518]）
- 修复 mysensors 网关在 Windows 上的安装（[@MartinHjelmare] - [#6500]）
- 更新前端（[@balloob]）
- 移除 mint 财务传感器（[@balloob] - [#6522]）
- 将 Vera 设备 ID 附加到实体 ID——但不附加到名称（[@pavoni] - [#6523]）
- 为 MQTT 传感器支持强制更新（[@vrnagy] - [#6492]）
- Wink 场景（快捷方式）支持（[@w1ll1am23] - [#6147]）
- 在 history_stats 中添加类型配置（[@bokub] - [#6430]）
- Discovery 使用字典而非数组（[@pavoni] - [#6525]）
- 修复 osramlightify 的色温转换（[@amelchio] - [#6516]）
- 将 Kodi 通知更新为异步（[@armills] - [#6497]）（不向后兼容的变更）
- 修复 mysensors 网关在 Windows 上的安装（[@MartinHjelmare] - [#6500]）
- 修复 osramlightify 的色温转换（[@amelchio] - [#6516]）
- 移除 mint 财务传感器（[@balloob] - [#6522]）
- 将 Vera 设备 ID 附加到实体 ID——但不附加到名称（[@pavoni] - [#6523]）
- Discovery 使用字典而非数组（[@pavoni] - [#6525]）
- 版本号提升至 0.41.0.dev0（[@lwis]）
- 简化 Android IP 摄像头发现（[@balloob] - [#6528]）
- 修复 Windows 上的 gen_requirements_all.py 脚本（[@siebert] - [#6547]）
- 修复 host 为 None 时 wake_on_lan 的 ping（[@iamtpage] - [#6532]）
- 可在 Python 中选择 mqtt:tls_version（[@dennisdegreef] - [#6442]）
- ZWave 二进制传感器测试（[@armills] - [#6555]）
- 将 zwave 发现重构为实体模式（[@armills] - [#6445]）
- 回退"将 zwave 发现重构为实体模式 (#6445)"（[@balloob] - [#6564]）
- 升级 blinkpy 版本，增加摄像头节流时间（[@fronzbot] - [#6561]）
- 如果 Apple TV 处于"关闭"状态则不启动推送更新器（[@jnewland] - [#6552]）
- 提升 voc 版本（修复加热器 bug）（[@molobrakos]）
- 移除 dispatcher 摄像头（[@pvizeli] - [#6579]）
- 修复 zwave 值被多个设备使用的情况（[@andrey-git] - [#6577]）
- 修复 hydroquebec（[@titilambert] - [#6574]）
- 升级 async_timeout 至 1.2.0（[@fabaff] - [#6590]）
- 升级 pyasn1 至 0.2.3（[@fabaff] - [#6588]）
- 升级 sqlalchemy 至 1.1.6（[@fabaff] - [#6591]）
- 升级 psutil 至 5.2.0（[@fabaff] - [#6585]）
- 升级 Sphinx 至 1.5.3（[@fabaff] - [#6587]）
- 将 pyecobee 版本更新至 0.0.7（[@dale3h] - [#6593]）
- 更新 SMA 太阳能传感器以适配新的 add_devices 回调（[@kellerza] - [#6602]）
- 修复链接（[@fabaff] - [#6612]）
- 升级 py-cpuinfo 至 0.2.7（[@fabaff] - [#6610]）
- 升级 googlemaps 至 2.4.6（[@fabaff] - [#6611]）
- 连接被拒绝时的错误处理（[@molobrakos] - [#6614]）
- 防止实体同时运行多个更新（[@pvizeli] - [#6511]）
- 为 notify/smtp 添加可配置的超时选项（[@hawk259] - [#6609]）
- 为 SHOW DIAGNOSTICS 查询定义数据库，因为有些用户没有…（[@tflack] - [#6566]）
- 修复 myq 卷帘更新，升级 pymyq（[@arraylabs] - [#6595]）
- 更新 mpd.py（[@yeralin] - [#6553]）（不向后兼容的变更）
- 升级至 dsmr_parser 0.8，支持协议 3 和 5（[@aequitas] - [#6600]）
- 添加"将 zwave 发现重构为实体模式"（[@balloob] - [#6565]）
- ZWave 气候测试（[@armills] - [#6629]）
- 正确标记 Kodi 媒体类型（[@armills] - [#6628]）
- 使用 sqlite 的 WAL 模式以避免 `database is locked` 错误（[@n8henrie] - [#6519]）
- 移除事件装饰器（[@balloob] - [#6634]）（不向后兼容的变更）
- 弃用事件转发（[@balloob]）
- 升级 aiohttp 至 1.3.4（[@pvizeli] - [#6643]）
- Kodi 为电视节目和音乐媒体添加额外属性（[@mvillarejo] - [#6622]）
- 添加 ZWave 卷帘测试（[@armills] - [#6648]）
- Kodi：修复剧集媒体类型分类（[@armills] - [#6645]）
- 将 LIFX 迁移到 aiolifx 以驱动灯泡（[@amelchio] - [#6584]）
- 修复 #6534（[@deisi] - [#6598]）
- self.loop.create_task -> self.add_job（[@balloob] - [#6632]）
- 修复 RFLINK 移除分组的 bug（[@pvizeli] - [#6580]）
- 版本号提升至 0.40.1（[@balloob]）
- 修复 host 为 None 时 wake_on_lan 的 ping（[@iamtpage] - [#6532]）
- 如果 Apple TV 处于"关闭"状态则不启动推送更新器（[@jnewland] - [#6552]）
- 修复 zwave 值被多个设备使用的情况（[@andrey-git] - [#6577]）
- 修复 hydroquebec（[@titilambert] - [#6574]）
- 将 pyecobee 版本更新至 0.0.7（[@dale3h] - [#6593]）
- 更新 SMA 太阳能传感器以适配新的 add_devices 回调（[@kellerza] - [#6602]）
- 由于 knx_2_float 无法处理 0，跳过将 knx 的 0 值转换为 float（[@goofz] - [#6626]）
- 修复 RFLINK 移除分组的 bug（[@pvizeli] - [#6580]）
- 添加工作日传感器（[@BastianPoe] - [#6599]）
- 为 Z-wave 开关添加测试（[@turbokongen] - [#6619]）
- 升级 python-digitalocean 至 1.11（[@fabaff] - [#6653]）
- 添加 Zwave 传感器测试（[@turbokongen] - [#6640]）
- 对输出值进行四舍五入（[@joe248] - [#6657]）
- 支持非客户端、NVidia Shield、动态分组、额外元数据（[@JesseWebDotCom] - [#6054]）
- 升级 astral 至 1.4（[@fabaff] - [#6332]）
- 升级 aiohttp 至 1.3.5（[@fabaff] - [#6660]）
- 检查 droplet 是否存在（[@fabaff] - [#6663]）
- 修正 refresh_node 的帮助文本（[@sebk-666] - [#6659]）
- 为 camera.synology 添加可配置的超时选项（[@hawk259] - [#6655]）
- 将 Android IP 摄像头库升级至 0.6（[@pvizeli] - [#6665]）
- 为 darksky 传感器添加纬度和经度配置（[@RickyTaterSalad] - [#6191]）
- 重构 Neurio 以添加每日电量传感器（[@mezz64] - [#6662]）
- 添加对同一家庭中多个 efergy 传感器的支持（[@miniconfig] - [#6630]）
- 添加新的 media_player 平台：Volumio 媒体播放器（[@jslove] - [#6556]）
- 为 Fritz!Box 通话监控添加电话簿查询支持（[@DavidMStraub] - [#6474]）
- 将 Emby 组件更新为异步（[@mezz64] - [#6664]）
- 修复 Windows 上 hass 脚本的执行（#4977）（[@matrixx567] - [#6601]）
- 修复"显示所有控件"功能（[@JesseWebDotCom]）
- 更新 Torque 组件以匹配最新的 API（[@tylercrumpton] - [#6671]）
- Rflink：添加对切换类型灯的支持（[@martinfrancois] - [#6521]）
- 升级 distro 至 1.0.3（[@fabaff] - [#6693]）
- 修复经度（[@mezz64] - [#6697]）
- 将 PyChromecast 提升至 0.8.1（[@balloob] - [#6702]）
- Kodi 使用库创建的 websocket 循环任务（[@armills] - [#6703]）
- 修复禁用 websocket 时的 Kodi（[@armills] - [#6706]）
- 修订功率和能量单位及属性名称（[@pavoni] - [#6212]）（不向后兼容的变更）
- 设置为 auto 时自动使用内置证书（[@printzlau] - [#6707]）（不向后兼容的变更）
- 更新前端（[@balloob]）
- 添加 zwave 灯测试（[@armills] - [#6710]）
- restore_state：如果域未定义则不崩溃（[@balloob] - [#6714]）
- 修复问题：luci 重启后返回 403 无效令牌 #6715（[@fbradyirl] - [#6717]）
- octoprint 完成度为 null 时不发出警告（[@jawilson] - [#6719]）
- ZWave 传感器测试（[@armills] - [#6721]）
- ZWave 开关测试（[@armills] - [#6722]）
- 更新前端（[@balloob]）
- 修复 LIFX 注销竞争问题（[@amelchio] - [#6723]）
- rest_command 无错误时不记录警告（[@balloob] - [#6713]）
- camera.zoneminder：显示录制状态（[@mnoorenberghe] - [#6686]）
- ZWave 锁测试（[@armills] - [#6730]）
- Tado 气候设备（[@wmalgadey] - [#6572]）
- 版本号提升至 0.40.2（[@balloob]）
- 将 PyChromecast 提升至 0.8.1（[@balloob] - [#6702]）
- 将核心依赖约束到核心版本（[@balloob] - [#6738]）
- 更新约束（[@balloob]）
- 添加对 Lutron Caseta 设备的支持（[@gurumitts] - [#6631]）
- 添加 Lyft 时间和价格传感器（基于 Uber 传感器）（[@drkp] - [#6711]）
- 添加 zwave 每节点实体（[@andrey-git] - [#6690]）
- 版本号提升至 0.41（[@balloob]）

[#6054]: https://github.com/home-assistant/home-assistant/pull/6054
[#6115]: https://github.com/home-assistant/home-assistant/pull/6115
[#6147]: https://github.com/home-assistant/home-assistant/pull/6147
[#6191]: https://github.com/home-assistant/home-assistant/pull/6191
[#6212]: https://github.com/home-assistant/home-assistant/pull/6212
[#6332]: https://github.com/home-assistant/home-assistant/pull/6332
[#6430]: https://github.com/home-assistant/home-assistant/pull/6430
[#6442]: https://github.com/home-assistant/home-assistant/pull/6442
[#6445]: https://github.com/home-assistant/home-assistant/pull/6445
[#6474]: https://github.com/home-assistant/home-assistant/pull/6474
[#6490]: https://github.com/home-assistant/home-assistant/pull/6490
[#6492]: https://github.com/home-assistant/home-assistant/pull/6492
[#6497]: https://github.com/home-assistant/home-assistant/pull/6497
[#6500]: https://github.com/home-assistant/home-assistant/pull/6500
[#6505]: https://github.com/home-assistant/home-assistant/pull/6505
[#6510]: https://github.com/home-assistant/home-assistant/pull/6510
[#6511]: https://github.com/home-assistant/home-assistant/pull/6511
[#6513]: https://github.com/home-assistant/home-assistant/pull/6513
[#6514]: https://github.com/home-assistant/home-assistant/pull/6514
[#6516]: https://github.com/home-assistant/home-assistant/pull/6516
[#6518]: https://github.com/home-assistant/home-assistant/pull/6518
[#6519]: https://github.com/home-assistant/home-assistant/pull/6519
[#6521]: https://github.com/home-assistant/home-assistant/pull/6521
[#6522]: https://github.com/home-assistant/home-assistant/pull/6522
[#6523]: https://github.com/home-assistant/home-assistant/pull/6523
[#6525]: https://github.com/home-assistant/home-assistant/pull/6525
[#6528]: https://github.com/home-assistant/home-assistant/pull/6528
[#6532]: https://github.com/home-assistant/home-assistant/pull/6532
[#6547]: https://github.com/home-assistant/home-assistant/pull/6547
[#6552]: https://github.com/home-assistant/home-assistant/pull/6552
[#6553]: https://github.com/home-assistant/home-assistant/pull/6553
[#6555]: https://github.com/home-assistant/home-assistant/pull/6555
[#6556]: https://github.com/home-assistant/home-assistant/pull/6556
[#6561]: https://github.com/home-assistant/home-assistant/pull/6561
[#6564]: https://github.com/home-assistant/home-assistant/pull/6564
[#6565]: https://github.com/home-assistant/home-assistant/pull/6565
[#6566]: https://github.com/home-assistant/home-assistant/pull/6566
[#6572]: https://github.com/home-assistant/home-assistant/pull/6572
[#6574]: https://github.com/home-assistant/home-assistant/pull/6574
[#6577]: https://github.com/home-assistant/home-assistant/pull/6577
[#6579]: https://github.com/home-assistant/home-assistant/pull/6579
[#6580]: https://github.com/home-assistant/home-assistant/pull/6580
[#6584]: https://github.com/home-assistant/home-assistant/pull/6584
[#6585]: https://github.com/home-assistant/home-assistant/pull/6585
[#6587]: https://github.com/home-assistant/home-assistant/pull/6587
[#6588]: https://github.com/home-assistant/home-assistant/pull/6588
[#6590]: https://github.com/home-assistant/home-assistant/pull/6590
[#6591]: https://github.com/home-assistant/home-assistant/pull/6591
[#6593]: https://github.com/home-assistant/home-assistant/pull/6593
[#6595]: https://github.com/home-assistant/home-assistant/pull/6595
[#6598]: https://github.com/home-assistant/home-assistant/pull/6598
[#6599]: https://github.com/home-assistant/home-assistant/pull/6599
[#6600]: https://github.com/home-assistant/home-assistant/pull/6600
[#6601]: https://github.com/home-assistant/home-assistant/pull/6601
[#6602]: https://github.com/home-assistant/home-assistant/pull/6602
[#6609]: https://github.com/home-assistant/home-assistant/pull/6609
[#6610]: https://github.com/home-assistant/home-assistant/pull/6610
[#6611]: https://github.com/home-assistant/home-assistant/pull/6611
[#6612]: https://github.com/home-assistant/home-assistant/pull/6612
[#6614]: https://github.com/home-assistant/home-assistant/pull/6614
[#6619]: https://github.com/home-assistant/home-assistant/pull/6619
[#6622]: https://github.com/home-assistant/home-assistant/pull/6622
[#6626]: https://github.com/home-assistant/home-assistant/pull/6626
[#6628]: https://github.com/home-assistant/home-assistant/pull/6628
[#6629]: https://github.com/home-assistant/home-assistant/pull/6629
[#6630]: https://github.com/home-assistant/home-assistant/pull/6630
[#6631]: https://github.com/home-assistant/home-assistant/pull/6631
[#6632]: https://github.com/home-assistant/home-assistant/pull/6632
[#6634]: https://github.com/home-assistant/home-assistant/pull/6634
[#6640]: https://github.com/home-assistant/home-assistant/pull/6640
[#6643]: https://github.com/home-assistant/home-assistant/pull/6643
[#6645]: https://github.com/home-assistant/home-assistant/pull/6645
[#6648]: https://github.com/home-assistant/home-assistant/pull/6648
[#6653]: https://github.com/home-assistant/home-assistant/pull/6653
[#6655]: https://github.com/home-assistant/home-assistant/pull/6655
[#6657]: https://github.com/home-assistant/home-assistant/pull/6657
[#6659]: https://github.com/home-assistant/home-assistant/pull/6659
[#6660]: https://github.com/home-assistant/home-assistant/pull/6660
[#6662]: https://github.com/home-assistant/home-assistant/pull/6662
[#6663]: https://github.com/home-assistant/home-assistant/pull/6663
[#6664]: https://github.com/home-assistant/home-assistant/pull/6664
[#6665]: https://github.com/home-assistant/home-assistant/pull/6665
[#6671]: https://github.com/home-assistant/home-assistant/pull/6671
[#6686]: https://github.com/home-assistant/home-assistant/pull/6686
[#6690]: https://github.com/home-assistant/home-assistant/pull/6690
[#6693]: https://github.com/home-assistant/home-assistant/pull/6693
[#6697]: https://github.com/home-assistant/home-assistant/pull/6697
[#6702]: https://github.com/home-assistant/home-assistant/pull/6702
[#6703]: https://github.com/home-assistant/home-assistant/pull/6703
[#6706]: https://github.com/home-assistant/home-assistant/pull/6706
[#6707]: https://github.com/home-assistant/home-assistant/pull/6707
[#6710]: https://github.com/home-assistant/home-assistant/pull/6710
[#6711]: https://github.com/home-assistant/home-assistant/pull/6711
[#6713]: https://github.com/home-assistant/home-assistant/pull/6713
[#6714]: https://github.com/home-assistant/home-assistant/pull/6714
[#6717]: https://github.com/home-assistant/home-assistant/pull/6717
[#6719]: https://github.com/home-assistant/home-assistant/pull/6719
[#6721]: https://github.com/home-assistant/home-assistant/pull/6721
[#6722]: https://github.com/home-assistant/home-assistant/pull/6722
[#6723]: https://github.com/home-assistant/home-assistant/pull/6723
[#6730]: https://github.com/home-assistant/home-assistant/pull/6730
[#6738]: https://github.com/home-assistant/home-assistant/pull/6738
[#6664]: https://github.com/home-assistant/home-assistant/pull/6664
[@BastianPoe]: https://github.com/BastianPoe
[@DavidMStraub]: https://github.com/DavidMStraub
[@JesseWebDotCom]: https://github.com/JesseWebDotCom
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@RickyTaterSalad]: https://github.com/RickyTaterSalad
[@aequitas]: https://github.com/aequitas
[@amelchio]: https://github.com/amelchio
[@andrey-git]: https://github.com/andrey-git
[@armills]: https://github.com/armills
[@arraylabs]: https://github.com/arraylabs
[@bachp]: https://github.com/bachp
[@balloob]: https://github.com/balloob
[@bokub]: https://github.com/bokub
[@dale3h]: https://github.com/dale3h
[@deisi]: https://github.com/deisi
[@dennisdegreef]: https://github.com/dennisdegreef
[@drkp]: https://github.com/drkp
[@fabaff]: https://github.com/fabaff
[@fbradyirl]: https://github.com/fbradyirl
[@finish06]: https://github.com/finish06
[@fronzbot]: https://github.com/fronzbot
[@goofz]: https://github.com/goofz
[@gurumitts]: https://github.com/gurumitts
[@hawk259]: https://github.com/hawk259
[@iamtpage]: https://github.com/iamtpage
[@jawilson]: https://github.com/jawilson
[@jnewland]: https://github.com/jnewland
[@joe248]: https://github.com/joe248
[@jslove]: https://github.com/jslove
[@kellerza]: https://github.com/kellerza
[@lwis]: https://github.com/lwis
[@martinfrancois]: https://github.com/martinfrancois
[@matrixx567]: https://github.com/matrixx567
[@mezz64]: https://github.com/mezz64
[@miniconfig]: https://github.com/miniconfig
[@mnoorenberghe]: https://github.com/mnoorenberghe
[@molobrakos]: https://github.com/molobrakos
[@mvillarejo]: https://github.com/mvillarejo
[@n8henrie]: https://github.com/n8henrie
[@pavoni]: https://github.com/pavoni
[@printzlau]: https://github.com/printzlau
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@sebk-666]: https://github.com/sebk-666
[@siebert]: https://github.com/siebert
[@tflack]: https://github.com/tflack
[@titilambert]: https://github.com/titilambert
[@turbokongen]: https://github.com/turbokongen
[@tylercrumpton]: https://github.com/tylercrumpton
[@vrnagy]: https://github.com/vrnagy
[@w1ll1am23]: https://github.com/w1ll1am23
[@craigjmidwinter]: https://github.com/craigjmidwinter
[@wmalgadey]: https://github.com/wmalgadey
[@yeralin]: https://github.com/yeralin

[components]: /integrations/
[kodi]: /integrations/kodi
[mpd]: /integrations/mpd
[emby]: /integrations/emby
[mqtt]: /docs/mqtt/
[plex]: /integrations/plex#media-player
[tado]: /integrations/tado
[volumio]: /integrations/volumio/
[workday]: /integrations/workday
[android]: /integrations/android_ip_webcam/
[shadow]: https://www.w3.org/TR/shadow-dom/

[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[discord]: https://discord.gg/home-assistant

[@bdurrer]: https://github.com/bdurrer
[interview]: /blog/2017/03/23/opensourcecraft-interview-with-founder-paulus-schoutsen/
[OpenSourceCraft]: http://codepop.com/open-sourcecraft
[clt]: https://chemnitzer.linux-tage.de/2017/en/
[workshop]: https://github.com/home-assistant/home-assistant-assets/tree/master/german/2017-clt-workshop
