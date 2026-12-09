---
title: "0.39：配置面板、状态恢复和改进的文档"
description: "0.39 是迄今为止我们最好的一次发布。"
date: 2017-02-25 08:04:05 +0000
date_formatted: "February 25, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-02-0.39/social.png
---

0.39 来了，这次发布带来了一些令人惊叹的新功能！

<a href='/home-assistant/integrations/#added_in_current_version'><img src='/home-assistant/images/blog/2017-02-0.39/social.png' style='border: 0;box-shadow: none;'></a>

## T 恤

首先，如果你还没看到：[我们现在有 T 恤了][t-shirt]，而且非常漂亮。T 恤的所有收益将捐赠给电子前哨基金会（Electronic Frontier Foundation）。头三天大家已经筹集了 400 美元！还在等 Teespring 回复我，欧盟商店敬请期待。

## 配置面板

没错，你没看错。我们有了配置面板。这只是众多小步骤中的第一步。打好基础很重要，它让我们可以在此基础上不断迭代。

首先，我们提供了三个简单的配置面板：

 - Core：允许你校验配置、重新加载 core/group/automation 配置以及重启/停止 Home Assistant
 - Group：允许你重命名分组、在 group/view 之间切换类型以及重新排序实体。
 - Z-Wave：允许你设置设备特定的配置项

<p class='img'>
  <img src='/home-assistant/images/blog/2017-02-0.39/config.png'>
  我们新配置面板的截图。
</p>

作为一项安全措施，配置面板需要在配置文件中激活才能启用。可以在你的 `configuration.yaml` 中添加以下内容：

```yaml
config:
```

使用我们的配置面板需要你按照配置面板所期望的结构来组织你的分组和 Z-Wave 设备配置。这是有意为之，因为我们不会去构建一个同时支持我们扩展的配置扩展钩子和配置面板的系统。二者只能选其一。

要在配置中激活它们，请在你的配置目录中创建空文件 `groups.yaml` 和 `zwave_device_config.yaml`，并在配置中添加以下条目：

```yaml
group: !include groups.yaml

zwave:
  device_config: !include zwave_device_config.yaml
```

_请注意这是第一个版本。会有缺失的功能，也可能会有问题。_

## 文档重组

感谢 [Fabian][@fabaff]，我们的文档得到了很好的重组。它完美了吗？还没有。但我们已经很接近了。我们把大量精力放在确保 Raspberry Pi 是入门指南的重点上。其他说明仍然可用，只是不再作为主要入门指南的一部分。

## 状态恢复

你是否曾因为一些输入组件或集成（integration）在重启后状态丢失而感到烦恼？现在不用再担心了。[Johann][@kellerza] 为 Home Assistant 添加了状态恢复的基础功能。在初始版本中，`input_select` 和 `input_boolean` 组件已获得支持。未来我们会将其添加到更多集成中。

## customize 和 Z-Wave "customize" 的不向后兼容变更

在之前的几个版本中，我们引入了一种新的 `customize` 方式。它变成了一个列表，允许以不同方式将配置匹配到实体。

我们意识到这把我们带进了一个必须摆脱的兔子洞。它不仅让事情变得不必要的复杂，还阻碍了配置面板的道路。谁不喜欢配置面板呢？

所以从这次发布开始，我们不得不做出一些不向后兼容的变更来纠正错误。我们将在今天晚些时候发布一个在线工具，帮助你将配置转换为新格式。

[**更新：在线工具可以在这里找到。**](https://jsfiddle.net/balloob/d2e56q6f/74/)

#### customize 已恢复为其原始配置

旧的 customize 回来了。按域名匹配或使用 glob 匹配的选项已被移至各自的选项中。现在它看起来像这样：

```yaml
homeassistant:
  customize:
    light.kitchen:
      hidden: true
  customize_domain:
    light:
      icon: mdi:home
  customize_glob:
    "light.kitchen_*":
      icon: mid:description
```

#### Z-Wave customize 现在是设备配置

有没有想过为什么 Z-Wave 的 customize 被称为 customize？是的，我们也有同样的疑问。所以在将其迁移到新配置格式时，我们决定也升级这个名称：

```yaml
zwave:
  device_config:
    light.kitchen:
      ignored: true
  device_config_domain:
    light:
      polling_intensity: 2
  device_config_glob:
    "light.kitchen_*":
      polling_intensity: 0
```

## 速度提升

最后要向 [Pascal][@pvizeli] 致敬。他一直在持续提升 Home Assistant 各处组件和平台的性能。

<!--more-->

## 所有变更

#### 新平台/组件

- [Telegram] webhooks（[@scipioni]）
- 添加了 [Openhome][openhome] 支持（[@bazwilliams]）
- UPS 传感器（[@happyleavesaoc]）
- FedEx 传感器（[@happyleavesaoc]）
- [Gstreamer][gstreamer] 媒体播放器（[@happyleavesaoc]）
- [iTach Remote][itach] 平台（[@alanfischer]）
- [myq] 卷帘罩组件（[@arraylabs]）
- 支持 [Open Energy Monitor Thermostat][oemt]（[@Cadair]）
- 添加 Fritzbox [Netmonitor][netmonitor]（[@PetePriority]）
- 为 [Yeelight Sunflower lights][sunflowers] 添加平台（[@lindsaymarkward]）
- 支持 [Pocket Casts][pocket]（[@molobrakos]）
- [VolvoOnCall][volvo] 组件，支持传感器、加热器和锁（[@molobrakos]）
- 添加 [pushsafer.com][pushsafer] 通知服务（[@appzer]）
- 为 Kodi 添加 [Websocket push][kodi] 通知（[@armills]）
- 新组件 'insteon_plm' 及相关平台（[@nugget]）
- 添加 [aurora][aurora] 传感器（[@walkerdb]）
- 添加 [Ebox][ebox] 传感器平台（[@titilambert]）
- 媒体播放器 [clementine][clementine] 遥控（[@jjmontesl]）
- 添加 [Fido][fido] 传感器（[@titilambert]）
- 添加 [History Statistics][history_stats] 传感器平台（[@bokub]）

#### 改进

- Tellduslive：与服务器失去连接时不再抛出异常（[@molobrakos]）
- Core：将 config.components 转换为 set（[@balloob]）
- Media Player - Apple TV：处理连接 Apple TV 时的连接错误，复用 aiohttp session，添加对开/关的伪支持（[@postlund]）
- Zoneminder：重构和 JSON 解码错误处理（[@pschmitt]）
- Recorder：为完整 schema 迁移添加测试，限制在 session 范围内（[@armills]）
- Device tracker - Tado：为 Tado 设备跟踪器添加多设备支持（[@markoudev]）
- Z-Wave：修复 zwave helper getter 在某些 None 结果上失败的问题。（[@andrey-git]）
- Core：`sensor_class` 迁移为 `device_class`（[@armills]）
- Sensor - Amcrest：为没有 software_information API 调用的 Amcrest 摄像头/固件避免 traceback（[@tchellomello]）
- Media Player - MPD：为 mpd 添加播放 URL 支持（[@jjmontesl]）
- Logbook：组件集使用 OR 添加（[@kellerza]）
- Config：添加 config 组件和 hassbian 示例面板（[@balloob]）
- Proximity：修复 proximity zone 错误地使用 name 而不是 zone 设置的问题（[@jjmontesl]）
- Z-Wave：为卷帘罩组件添加 device_class 支持（[@armills]）
- Config：添加 check_config API（[@balloob]）
- Media player：为 media_player 组件添加 media_image（[@postlund]）
- Sensor- Vasttrafik.py：vasttrafik：读取错误时更新 token（[@persandstrom]）
- Z-Wave.py：强制更新 zwave 传感器（[@andrey-git]）
- Core：两阶段关闭（[@pvizeli]）
- Z-Wave：将 customize 重命名为 device_config（[@balloob]）
- Thingspeak：使用正确的 API key（[@fabaff]）
- Lock - Nuki：减少 Nuki Lock 的电池消耗（[@pschmitt]）
- Notify - Webostv：仅在未配对时才尝试配对 notify.webostv（[@andersonshatch]）
- KNX：修复来自 knx 总线的缓慢状态更新（[@keerts]）
- HDMI-CEC：HDMI_CEC 自定义 [破坏性变更]（[@balloob]，[@andrey-git]）
- Sensor - Moon：移除计量单位（[@fabaff]）
- Z-Wave：添加初始 Z-Wave 配置面板（[@balloob]）
- History：允许打印 history 返回的状态数量以及提取和添加一天所花费的时间（[@andrey-git]）
- MQTT：为发现启用传感器（[@fabaff]）
- Light - Limitlessled：为 bridge v6 和 RGBWW 灯泡添加 limitlessled 支持。（[@soldag]）
- Config - Hassbian：使用真实输出更新 hassbian 组件（[@balloob]）
- Media Player - Sonos：修复失去连接后 sonos favorite_source 的 bug（[@pvizeli]）
- Sensor - SenseHAT：添加用于声明 SenseHAT 是否已连接的标志（[@nodinosaur]）
- RFLink：重连健壮性，暴露连接状态。（[@aequitas]）
- Media player - CMUS：从属性中移除 IO（[@armills]）
- Light - Litejet：灯应该有在 UI 中调暗的选项。（[@joncar]）
- Light - Hue：为 hue 灯添加 effect_list（[@armills]）
- Media player - Liveboxplaytv：更新 liveboxplaytv 并捕获连接错误（[@pschmitt]）
- Light - Lifx：修复 lifx 灯的色温转换（[@kitcorey]）
- Light - Flux_LED：通过添加特效更新 FLUX_LED（[@dramamoose]）
- Alarm control panel - Simplisafe：SimpliSafe 更新（[@w1ll1am23]）
- Cover：为卷帘罩组件添加 supported_features（[@armills]）
- Wink：为 Wink 设备添加防拆检测。（[@w1ll1am23]）
- Sensor - onewire：添加对别名 owfs 传感器的支持（[@normakm]）
- Weather：天气预报（[@Tommatheussen]）
- Device tracker - ASUSwrt：在 AsusWRT 中添加对备用 SSH 端口的支持（[@swbradshaw]）
- Zoneminder：添加摄像头 mjpeg 流支持（[@mnoorenberghe]）
- Restore：Restore_state 辅助元素，用于在启动时从数据库恢复实体状态（[@kellerza]）
- Sensor - Darksky：为 Darksky 组件添加 'entity_picture'（[@aronsky]）
- Media Player - Samsungtv：添加通过网络唤醒 Samsung 电视的支持（[@justin8]）
- MQTT：将 MQTT 平台转换为 async（[@pvizeli]）
- tests/integrations/device_tracker/test_init.py：为 device_tracker 添加恢复（[@kellerza]）
- Discovery：使其可以在发现中忽略平台（[@postlund]）
- Image processing：添加 `device_class`（[@pvizeli]）

### Release 0.39.1 - February 27

 - 为 Paho 内存溢出问题添加变通方案（[@pvizeli]）
 - 存储分组配置时发生错误时，直接失败而不是清空配置。（[@balloob]）

### Release 0.39.2 - March 1

 - 将 Zigbee 从 eventbus 迁移到 dispatcher（[@pvizeli]）
- 修复 discovery 占用全部内存和 CPU 的问题（[@balloob] + [@tomusher]）

### Release 0.39.3 - March 4

 - 防止被发现的服务和设备被处理两次（@colinodell）

#### 不向后兼容的变更

 - VolvoOnCall 已扩展了更多功能，并不得不转换为一个组件
 - 对 Bridge v6 和 RGBWW 灯泡的 Limitlessled 支持要求用户指定 `version` 和 `port
 - hdmi_cec 配置现在要求用户在 hdmi_cec 配置中设置类型，而不是使用 `customize`：

```yaml
hdmi_cec:
  types:
    hdmi_cec.hdmi_5: media_player
```

#### Bug 修复：

[@pvizeli], [@LinuxChristian], [@molobrakos], [@balloob], [@rytilahti], [@fabaff], [@andrey-git], [@aequitas], [@konikvranik], [@Danielhiversen], [@colinodell], [@pschmitt], [@bachp], [@bachp],[@w1ll1am23], [@valentinalexeev], [@robbiet480], [@MartinHjelmare], [@happyleavesaoc], [@tdickman], [@arraylabs], [@lwis], [@titilambert]

### 如果你需要帮助...
...请随时使用我们非常活跃的[论坛][forum]，或加入我们的[聊天][discord]。发布说明已启用评论，但更建议你使用前述沟通渠道。谢谢。

### 报告问题
遇到了本次发布引入的问题？请在我们的 [issue 跟踪器][issue] 中报告。请确保填写问题模板的所有字段。

[@tomusher]: https://github.com/tomusher
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@nugget]: https://github.com/nugget
[@PetePriority]: https://github.com/PetePriority
[@dramamoose]: https://github.com/dramamoose
[@fabaff]: https://github.com/fabaff
[@joncar]: https://github.com/joncar
[@alanfischer]: https://github.com/alanfischer
[@LinuxChristian]: https://github.com/LinuxChristian
[@justin8]: https://github.com/justin8
[@jjmontesl]: https://github.com/jjmontesl
[@tdickman]: https://github.com/tdickman
[@Danielhiversen]: https://github.com/Danielhiversen
[@pavoni]: https://github.com/pavoni
[@Tommatheussen]: https://github.com/Tommatheussen
[@pvizeli]: https://github.com/pvizeli
[@keerts]: https://github.com/keerts
[@arraylabs]: https://github.com/arraylabs
[@soldag]: https://github.com/soldag
[@walkerdb]: https://github.com/walkerdb
[@kellerza]: https://github.com/kellerza
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@bazwilliams]: https://github.com/bazwilliams
[@appzer]: https://github.com/appzer
[@tchellomello]: https://github.com/tchellomello
[@aronsky]: https://github.com/aronsky
[@swbradshaw]: https://github.com/swbradshaw
[@colinodell]: https://github.com/colinodell
[@nodinosaur]: https://github.com/nodinosaur
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@bokub]: https://github.com/bokub
[@markoudev]: https://github.com/markoudev
[@titilambert]: https://github.com/titilambert
[@aequitas]: https://github.com/aequitas
[@mnoorenberghe]: https://github.com/mnoorenberghe
[@Cadair]: https://github.com/Cadair
[@postlund]: https://github.com/postlund
[@konikvranik]: https://github.com/konikvranik
[@scipioni]: https://github.com/scipioni
[@andrey-git]: https://github.com/andrey-git
[@persandstrom]: https://github.com/persandstrom
[@lwis]: https://github.com/lwis
[@balloob]: https://github.com/balloob
[@bachp]: https://github.com/bachp
[@robbiet480]: https://github.com/robbiet480
[@lindsaymarkward]: https://github.com/lindsaymarkward
[@valentinalexeev]: https://github.com/valentinalexeev
[@armills]: https://github.com/armills
[@molobrakos]: https://github.com/molobrakos
[@normakm]: https://github.com/normakm
[@rytilahti]: https://github.com/rytilahti
[@pschmitt]: https://github.com/pschmitt
[@kitcorey]: https://github.com/kitcorey
[@andersonshatch]: https://github.com/andersonshatch

[telegram]: /integrations/telegram_webhooks/
[pushsafer]: /integrations/pushsafer
[openhome]: /integrations/openhome
[ups]: /integrations/ups
[fido]: /integrations/fido
[gstreamer]: /integrations/gstreamer
[clementine]: /integrations/clementine
[ebox]: /integrations/ebox
[aurora]: /integrations/aurora
[netmonitor]: /integrations/fritzbox#sensor_netmonitor/
[itach]: /integrations/itach
[sunflowers]: /integrations/yeelightsunflower/
[kodi]: /integrations/kodi
[myq]: /integrations/myq
[oemt]: /integrations/oem
[volvo]: /integrations/volvooncall/
[pocket]: /integrations/pocketcasts
[config]: /integrations/config/
[history_stats]: /integrations/history_stats


[docs]: /docs/
[getting-started]: /getting-started/
[docs-issue]: https://github.com/home-assistant/home-assistant.io/issues/1603

[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[t-shirt]: /blog/2017/02/22/home-assistant-tshirts-have-arrived/
[discord]: https://discord.gg/home-assistant
