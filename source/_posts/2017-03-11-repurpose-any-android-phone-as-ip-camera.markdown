---
title: "Home Assistant 0.40：把任何 Android 手机变成 IP 网络摄像头"
description: "启动性能大幅提升，并为 MQTT、Z-Wave 修复了大量 bug。"
date: 2017-03-11 08:04:05 +0000
date_formatted: "March 11, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-03-0.40/social.png
---

<a href='/home-assistant/integrations/#added_in_current_version'><img src='/home-assistant/images/blog/2017-03-0.40/social.png' style='border: 0;box-shadow: none;'></a>

0.40 版本已经到来了！这个版本的主要重点是性能和 bug 修复。非常感谢 [@pvizeli] 推动了这项工作。现在启动速度非常快。我们还继续为拖慢 Home Assistant 的组件（component）和平台添加警告。

有些人把我们最近添加的警告理解为 0.39 引发了导致警告的问题。事实并非如此，这些平台和组件已经表现异常一段时间了，只是现在我们添加了警告，以便能够追踪到问题根源。

在继续讨论这个版本的所有改进之前，我想花一点时间感谢 Home Assistant 社区中对 Home Assistant 的成功至关重要的几位成员。非常感谢 [@dale3h]、[@CCOSTAN]、[@skalavala]、[@rrubin0]、[@brahmafear]、[@bassclarinetl2] 和 [@torn8o]！这些人都在我们的[主聊天频道][main chat channel]里活跃，帮助新用户入门，并在老用户遇到问题时提供帮助。没有你们付出的努力，就没有 Home Assistant！🙇

我们社区的强大也体现在数字上。通过销售[我们的 T 恤][hass-shirt]，我们已经共同为 [EFF] 募集了超过 700 美元！你们所有人都太棒了！另一个值得一提的数字是，这个版本使 Home Assistant 的集成（integration）数量突破了 600 个。再次感谢你们所有人！

## Z-Wave 现在是线程安全的

[@andrey-git] 花了大量时间来提升 Z-Wave 的性能。它应该不再会导致 Home Assistant 运行变慢，或引发计时器失去同步的警告。

## 关于 0.39 中 MQTT 内存溢出错误的更新

MQTT 开始在某些人的 Raspberry Pi 上引发"内存溢出（Out of Memory）"错误。我们已经追踪到这是使用旧固件的 Raspberry Pi 导致的。如果您遇到此问题，请[使用 `rpi-update` 升级您的固件](https://github.com/Hexxeh/rpi-update#installing)。

## 把任何 Android 手机变成 IP 摄像头

借助 [@robbiet480] 和 [@pvizeli] 添加的对 [IP Webcam](/home-assistant/integrations/android_ip_webcam/) 的新支持，您现在可以将任何 Android 手机改造成多功能 IP 网络摄像头。您可以做一些很酷的事情：

 - 集成 Android 设备的摄像头
 - 检测到运动时的二进制传感器（binary sensor）
 - 公开设备传感器的传感器，包括气压、声音、电池、光线
 - 控制设备功能，如 GPS、夜视和摄像头闪光灯

<p class='img'>
<img src='/home-assistant/images/blog/2017-03-0.40/ipwebcam.png' />
IP 网络摄像头集成提供的所有不同功能截图。
</p>

## 其他亮点

 - 新增对使用 Zamg 天气数据的奥地利天气支持（[@Zac-HD]）
 - 新增 Ring.com 可视门铃集成（[@tchellomello]）
 - 新增 Blink 家庭安防摄像头支持（[@fronzbot]）
 - AppleTV 已改为向 Home Assistant 推送数据，而不再需要我们轮询（[@postlund]）

## 不向后兼容的变更

- Vera 实体 ID 已更改。这是一次性的变更，用于迁移到可防止未来冲突的模型。
- Twilio 通知平台现在必须通过 twilio 组件进行配置。

```yaml
twilio:
  account_sid: "abc"
  auth_token: "xyz"
```

- 如果您使用异步自定义组件，传入的 `async_add_devices` 方法现在是回调（callback）而不是协程函数。

### 如果您需要帮助...
...请随时使用我们非常活跃的[论坛][forum]，或加入我们的[聊天][discord]。发布说明已启用评论，但更建议您使用前述沟通渠道。谢谢。

### 报告问题
遇到此版本引入的问题？请在我们的[问题追踪器][issue]中报告。请确保填写问题模板的所有字段。

### 0.40.1 版本 - 3 月 16 日

- 修复 wake_on_lan 以 None 作为主机时的 ping（[@iamtpage] - [#6532]）
- 当 Apple TV 处于"关闭"状态时不启动推送更新器（[@jnewland] - [#6552]）
- 修复 zwave 值被多个设备使用的情况。（[@andrey-git] - [#6577]）
- 修复 hydroquebec（[@titilambert] - [#6574]）
- 将 pyecobee 版本更新到 0.0.7（[@dale3h] - [#6593]）
- 更新 SMA 太阳能传感器以适配新的 add_devices 回调（[@kellerza] - [#6602]）
- 由于 knx_2_float 无法处理 0，跳过将 0 值从 knx 转换为 float（[@goofz] - [#6626]）
- 修复 Osram Lightify 颜色（[@deisi] - [#6598]）
- Bugfix RFLINK 移除分组（[@pvizeli] - [#6580]）

### 0.40.2 版本 - 3 月 22 日

用于修复依赖问题的热修复版本。有关该问题的更多详细信息，请参阅[这篇博客文章](/home-assistant/blog/2017/03/22/broken-dependencies/)。

- 防止按需安装的依赖安装不同版本的核心依赖（[@balloob] - [#6738]）
- 升级 PyChromecast 以消除一些无害的错误（[@balloob] - [#6702]）

<!--more-->

## 所有变更

- 清理 run_callback_threadsafe（[@pvizeli]）
- 使用 H2 标题拆分不同章节（[@colinodell]）
- 重构 envisalink（[@pvizeli]）
- 在 OZW 线程上创建 zwave 设备，并仅在发现期间添加它们（[@andrey-git]）
- Bugfix 恢复启动状态（[@kellerza]）
- 随机测试修复（[@balloob]）
- 移除自动重新加载分组配置（[@balloob]）
- 默认配置以设置分组编辑器（[@balloob]）
- minor broadlink 修复（[@danielhiversen]）
- 将 Yeelight Sunflower 灯光平台更新到 0.0.6（@lindsaymarkwawrd）
- 一些 zwave 清理（[@andrey-git]）
- sensor.speedtest：提供默认图标（[@molobrakos]）
- 测试 RM2 返回的温度（[@aronsky]）
- Zamg 天气（[@Zac-HD]）
- 修复错误登录的报告（[@balloob]）
- 将 mqtt 从 eventbus 迁移到 dispatcher / 为 dispatcher 添加 unsub（[@pvizeli]）
- 将 flake8 和 pylint 更新到最新版本（[@andrey-git]）
- 修复链接（[@fabaff]）
- 让 glob 保持顺序（[@andrey-git]）
- 更新正则表达式（[@fabaff]）
- 修复 recorder 异步（[@balloob]）
- 修复 Python < 3.6 下 livebox-play 的交互（[@pschmitt]）
- 确保我们正确关闭 HASS 实例。（[@balloob]）
- 添加更改日志级别的服务（[@postlund]）
- 将 ffmpeg 从 hass.data 实体存储迁移到 dispatcher。（[@pvizeli]）
- Feature/reorg recorder（[@balloob]）
- Bugfix mqtt socket 错误（[@pvizeli]）
- Notify ciscospark（[@shenning00]）
- 配置修复（[@balloob]）
- Bugfix mqtt paho 客户端节省时间（[@pvizeli]）
- 正确报告每种 hue 灯泡类型的功能（[@jawilson]）
- 本地文件摄像头现在支持尚不存在的文件。（[@jjmontesl]）
- light.transition 现在支持 float 而不是 int，以便能够执行更快的过渡（[@BillyNate]）
- 修复连接到 hue 桥接器的 OSRAM 灯（[@groth-its]）
- 添加对 MAX!Cube 恒温器和窗户传感器（window shutter sensor）的支持（[@BastianPoe]）
- 模拟调制解调器来电显示支持（[@vroomfonde1]）
- [sensor.dnsip] 新传感器：DNS IP（[@danielperna84]）
- 更新 Yeelight Sunflower 灯光平台的库版本（修复 0.0.7 的打包问题）（@lindsaymarkwawrd）
- 通过附加设备 ID 防止 Vera 设备名称重复（[@arjenfvellinga]）
- 为 MH-Z19 CO2 传感器添加温度支持。（[@andrey-git]）
- 提高 history_stats 精度（[@bokub]）
- 更新 pyitachip2ir（[@alanfischer]）
- Influx 修复（[@open-homeautomation]）
- 修复 toggle 和 media_play_pause 的 post async（[@armills]）
- 将日历设置迁移到异步。（[@pvizeli]）
- Frontier silicon（[@zhelev]）
- Bootstrap / 组件异步设置（[@pvizeli]）
- 将 kpH 和 mpH 转换为 kph 和 mph（[@ericgingras]）
- 将 netdisco 回滚到 0.8.2 以解决 #6165（[@deftdawg]）
- 加载 yaml 时记录错误（[@kellerza]）
- Bootstrap 微调测试（[@balloob]）
- Telegram webhooks 新文本事件（[@scipioni]）
- 清理 component track_point_in_utc_time 的使用（[@pvizeli]）
- 发现修复（[@balloob]）
- 针对 3.6-dev 进行测试（[@balloob]）
- Bugfix Zigbee / 从 eventbus 迁移到 dispatcher（[@pvizeli]）
- 将 netdisco 升级到 0.9.1（[@balloob]）
- sensor.dovado：在 update 中计算状态（[@molobrakos]）
- 修复 mysensors 回调竞态（[@MartinHjelmare]）
- 将 TwitterAPI 升级到 2.4.5（[@fabaff]）
- 将 py-cpuinfo 升级到 0.2.6（[@fabaff]）
- 模板传感器更改流程 / 添加恢复（[@pvizeli]）
- Zwave 优化 value_added（[@andrey-git]）
- 更新 Vagrant provision.sh（[@shaftoe]）
- 更新 Adafruit_Python_DHT 以支持新的 Raspberry 内核（[@masarliev]）
- 当未设置 userdevicename 时，使用旧的序列号逻辑为名称添加回退（[@reedriley]）
- 改进 Honeywell US 气候组件（[@titilambert]）
- 模板二进制传感器更改流程 / 添加恢复（[@pvizeli]）
- 额外支持 ecobee 保持模式（hold mode）（[@Duoxilian]）
- 更新将 XY 转换为 RGB 的公式（[@dramamoose]）
- 为测试实例使用动态端口（[@armills]）
- 添加对连续执行多个代码的支持（[@martinfrancois]）
- 在 Apple TV 中使用推送更新（[@postlund]）
- 修复开发 Dockerfile 中 sudo 命令未找到的错误（[@jawilson]）
- 修复日历认证文本，并处理没有摘要的日历事件。（[@alanfischer]）
- 将 dispatcher 移出 init。（[@pvizeli]）
- Zwave：添加移除/替换失败节点的服务。（[@andrey-git]）
- 模板开关更改流程 / 添加恢复（[@pvizeli]）
- 将 limitlessled 依赖升级到 1.0.5。（[@janLo]）
- snmp：将 pysnmp 升级到 4.3.4（[@milaq]）
- Bugfix 新的 async_add_devices 函数（[@pvizeli]）
- input_slider 的恢复（[@pvizeli]）
- 添加 IPv4 数据收集器（[@open-homeautomation]）
- 从 as_timestamp 模板函数返回 None 而不是抛出 ValueException。（[@jjmontesl]）
- [recorder] 捕获更多启动错误 #6179（[@kellerza]）
- twilio 组件（[@happyleavesaoc]）
- 添加 Z-Wave 电池电量作为传感器。（[@andrey-git]）
- OwnTrack 异步（[@pvizeli]）
- 修复 mqtt 可能订阅多个主题的问题（[@pvizeli]）
- 将 mqtt 追踪器和 arwn 传感器迁移到异步 / 清理 owntrack（[@pvizeli]）
- Z-Wave 防止 I/O 事件循环（[@balloob]）
- 将 pwaqi 更新到 3.0 以使用公共 API（[@valentinalexeev]）
- 将 Hikvision 二进制传感器更新到最新库，移除 pyDispatcher（[@mezz64]）
- 不初始化已被发现的组件（[@colinodell]）
- Comed 每小时定价传感器（[@joe248]）
- 为 Hydroquebec 添加多合同支持（[@titilambert]）
- 添加 Zwave 刷新服务（[@andrey-git]）
- 为通用恒温器添加 keep-alive 功能（[@aronsky]）
- 修复德语版 Windows 10 的 wake_on_lan（#6397）（[@siebert]）
- flux led 库（[@danielhiversen]）
- 清理异步处理（[@pvizeli]）
- 自动化实体的恢复（[@kellerza]）
- 修复无互联网的测试（[@balloob]）
- 防止 apns 中更多 I/O（[@balloob]）
- device_tracker 平台上的恢复流程（[@pvizeli]）
- switch.tplink：捕获来自 pyHS100 的异常，以避免在插座不可用时刷屏日志（[@rytilahti]）
- 添加支持 Ring.com 设备的传感器（[@tchellomello]）
- 将 bootstrap 拆分为 bs + setup（[@balloob]）
- 微调 recorder/restore_state（[@balloob]）
- 修复 ip bans.yaml 不必要的警告（[@balloob]）
- 更好的 restore_state 警告（[@balloob]）
- 在打开 LIFX 灯泡之前设置新颜色（[@amelchio]）
- 不在摄像头 URL 中记录用户名和密码（[@ishults]）
- 在 IMAP 未读计数中忽略已删除的邮件（#6394）（[@amelchio]）
- 将 zwave 更新延迟 100ms 以进行分组。（[@andrey-git]）
- 将 _scheduled_update 重命名为 _update_scheduled（[@andrey-git]）
- 回退"为测试使用动态端口分配"（[@armills]）
- 修复 Tado device_tracker 在移动设备启用了地理围栏（geofencing）但当前位置未知时的异常。（[@jmvermeulen]）
- 添加 Z-Wave 变通方法以在更新时进行完整刷新（[@andrey-git]）
- 当端口匹配 mqtts 时使用捆绑的证书（[@dennisdegreef]）
- Bugfix samsungtv 发现（[@pvizeli]）
- 为 Ring 传感器添加单元测试（[@tchellomello]）
- 缩短 recorder 连接初始化（[@balloob]）
- KWB Easyfire 支持（[@bimbar]）
- 提升支持库的版本号（[@bazwilliams]）
- 在 webostv 通知中发送 logo（[@andersonshatch]）
- 将 netdisco 升级到 0.9.2（[@balloob]）
- 允许针对 uvloop 进行测试（[@balloob]）
- 修复问题（[@appzer]）
- 移除连接状态。（[@aequitas]）
- 支持 Blink 摄像头系统（[@fronzbot]）
- 为缓慢的平台/组件添加警告（[@balloob]）
- 修复 Linux 上的 wake_on_lan ping。（[@siebert]）
- 添加移除服务支持 / 重新加载脚本支持（[@pvizeli]）
- 扩展 MQTT 灯光（[@robbiet480]）
- 允许为 Pi-Hole 传感器配置条件（[@colinodell]）
- 改进 iCloud 双因素认证（2FA）支持。（[@reedriley]）
- 更新 pymyq 依赖（[@arraylabs]）
- 不再总是假定 manufacturername 存在（[@balloob]）
- 添加 Z-Wave 灯光测试的第一版（[@balloob]）
- Bugfix mqtt socket 内存错误（[@pvizeli]）
- 提高灯光过渡的上限（[@amelchio]）
- Bugfix Android 摄像头自动发现设置（[@pvizeli]）
- 更新到 Pyunifi 2.0（[@finish06]）
- Insteon 库（[@craigjmidwinter]）
- Bugfix rpi_rf 清理（[@pvizeli]）
- Android 网络摄像头更好的错误处理 / 升级库到 0.4（[@pvizeli]）

[@BastianPoe]: https://github.com/BastianPoe
[@BillyNate]: https://github.com/BillyNate
[@Duoxilian]: https://github.com/Duoxilian
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@Zac-HD]: https://github.com/Zac-HD
[@aequitas]: https://github.com/aequitas
[@alanfischer]: https://github.com/alanfischer
[@amelchio]: https://github.com/amelchio
[@andersonshatch]: https://github.com/andersonshatch
[@andrey-git]: https://github.com/andrey-git
[@appzer]: https://github.com/appzer
[@arjenfvellinga]: https://github.com/arjenfvellinga
[@armills]: https://github.com/armills
[@aronsky]: https://github.com/aronsky
[@arraylabs]: https://github.com/arraylabs
[@balloob]: https://github.com/balloob
[@bazwilliams]: https://github.com/bazwilliams
[@bimbar]: https://github.com/bimbar
[@bokub]: https://github.com/bokub
[@colinodell]: https://github.com/colinodell
[@danielhiversen]: https://github.com/danielhiversen
[@danielperna84]: https://github.com/danielperna84
[@dennisdegreef]: https://github.com/dennisdegreef
[@dramamoose]: https://github.com/dramamoose
[@fabaff]: https://github.com/fabaff
[@finish06]: https://github.com/finish06
[@fronzbot]: https://github.com/fronzbot
[@groth-its]: https://github.com/groth-its
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@ishults]: https://github.com/ishults
[@janLo]: https://github.com/janLo
[@jawilson]: https://github.com/jawilson
[@jjmontesl]: https://github.com/jjmontesl
[@jmvermeulen]: https://github.com/jmvermeulen
[@joe248]: https://github.com/joe248
[@deftdawg]: https://github.com/deftdawg
[@kellerza]: https://github.com/kellerza
[@martinfrancois]: https://github.com/martinfrancois
[@masarliev]: https://github.com/masarliev
[@mezz64]: https://github.com/mezz64
[@milaq]: https://github.com/milaq
[@molobrakos]: https://github.com/molobrakos
[@open-homeautomation]: https://github.com/open-homeautomation
[@postlund]: https://github.com/postlund
[@pschmitt]: https://github.com/pschmitt
[@pvizeli]: https://github.com/pvizeli
[@reedriley]: https://github.com/reedriley
[@robbiet480]: https://github.com/robbiet480
[@rytilahti]: https://github.com/rytilahti
[@scipioni]: https://github.com/scipioni
[@shaftoe]: https://github.com/shaftoe
[@shenning00]: https://github.com/shenning00
[@siebert]: https://github.com/siebert
[@tchellomello]: https://github.com/tchellomello
[@titilambert]: https://github.com/titilambert
[@valentinalexeev]: https://github.com/valentinalexeev
[@vroomfonde1]: https://github.com/vroomfonde1
[@craigjmidwinter]: https://github.com/craigjmidwinter
[@zhelev]: https://github.com/zhelev
[main chat channel]: https://discord.gg/home-assistant
[@dale3h]: https://github.com/dale3h
[@CCOSTAN]: https://github.com/CCOSTAN
[@skalavala]: https://github.com/skalavala
[@rrubin0]: https://github.com/rrubin0
[@brahmafear]: https://github.com/brahmafear
[@bassclarinetl2]: https://github.com/bassclarinetl2
[@torn8o]: https://github.com/torn8o
[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[EFF]: https://www.eff.org
[hass-shirt]: /blog/2017/02/22/home-assistant-tshirts-have-arrived/
[#6532]: https://github.com/home-assistant/home-assistant/pull/6532
[#6552]: https://github.com/home-assistant/home-assistant/pull/6552
[#6574]: https://github.com/home-assistant/home-assistant/pull/6574
[#6577]: https://github.com/home-assistant/home-assistant/pull/6577
[#6580]: https://github.com/home-assistant/home-assistant/pull/6580
[#6593]: https://github.com/home-assistant/home-assistant/pull/6593
[#6598]: https://github.com/home-assistant/home-assistant/pull/6598
[#6602]: https://github.com/home-assistant/home-assistant/pull/6602
[#6626]: https://github.com/home-assistant/home-assistant/pull/6626
[@deisi]: https://github.com/deisi
[@goofz]: https://github.com/goofz
[@iamtpage]: https://github.com/iamtpage
[@jnewland]: https://github.com/jnewland
[#6702]: https://github.com/home-assistant/home-assistant/pull/6702
[#6738]: https://github.com/home-assistant/home-assistant/pull/6738
[discord]: https://discord.gg/home-assistant
