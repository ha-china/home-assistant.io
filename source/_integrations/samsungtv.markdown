---
description: 有关如何将 Samsung Smart TV 集成到 Home Assistant 的说明。
ha_release: 0.13
ha_domain: samsungtv
---

**Samsung Smart TV** {% term integration %} 集成允许您控制 [Samsung Smart TV](https://www.samsung.com/uk/tvs/all-tvs/)。

使用场景：当所有人离开家时关闭电视、门铃响起时暂停播放、从仪表盘切换到流媒体应用或 HDMI 输入，或者通过自动化发送遥控按键序列。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 电视机的主机名或 IP 地址。
PIN:
  description: "电视上显示的 PIN 码。仅在使用加密协议的电视（部分 H 和 J 系列型号）上才会要求输入。在其他型号上，请改为在电视上接受授权弹窗。"
{% endconfiguration_basic %}

## 支持的设备

以下 Samsung 电视型号已知受该集成支持：

- 搭载 Tizen 操作系统的 Samsung Smart TV（2016 年及以后）
- 支持 WebSocket API 的 Samsung 电视
- 同时具备 REST API 和 WebSocket 能力的 Samsung 电视型号

关于具体型号的兼容性，请查看您电视的规格，确保其具备智能平台和网络连接功能。

## 支持的功能

Samsung Smart TV 集成提供以下实体（entity）和功能：

### 媒体播放器

- **电源控制**：打开和关闭电视
- **音量控制**：调节音量以及静音/取消静音
- **频道选择**：直接按数字更换频道
- **来源选择**：在电视、HDMI 输入和应用程序之间切换
- **播放控制**：播放和暂停媒体
- **上一曲和下一曲**：以频道加和频道减的方式发送到电视

### 遥控器

- **按键命令**：使用标准按键代码向电视发送遥控命令
- **命令序列**：按顺序执行多个命令
- **扩展按键支持**：导航、菜单控制和特殊功能

### 诊断

- **设备诊断**：用于排查设备连接和状态的故障信息

{% include integrations/triggers.md %}

## 数据更新

该集成每 10 秒轮询一次每台电视，以检查其是否开启。根据型号不同，它会使用本地 REST API、WebSocket 连接或旧版遥控连接。
如果电视支持 UPnP，音量级别和静音状态会通过 UPnP 事件推送到 Home Assistant。

### 打开动作

如果集成在发现过程中获知了电视的 MAC 地址，则在调用打开时会尝试使用 wake on LAN（网络唤醒）将其唤醒。为此，电视上必须启用 wake on LAN。如果电视连接在智能插排上，或需要更复杂的开启流程，可以提供一个 `turn_on` 动作，它将优先于内置的 wake on LAN 功能。

您可以通过用户界面创建自动化：在设备页面创建新自动化，并选择 **Device is requested to turn on**（设备被请求打开）自动化。
也可以使用自动化动作来创建自动化：

```yaml
# Example configuration.yaml entry
wake_on_lan: # enables `wake_on_lan` integration

automation:
  - alias: "Turn On Living Room TV with WakeOnLan"
    triggers:
      - trigger: samsungtv.turn_on
        entity_id: media_player.samsung_smart_tv
    actions:
      - action: wake_on_lan.send_magic_packet
        data:
          mac: aa:bb:cc:dd:ee:ff
```

可以配置任何其他用于给设备通电的[动作](/home-assistant/docs/automation/action/)。

### 用法

#### 更换频道

可以通过调用 `media_player.play_media` 动作并使用以下数据来更换频道：

```yaml
entity_id: media_player.samsung_tv
media_content_id: 590
media_content_type: channel
```

#### 选择来源

可以在 `TV` 和 `HDMI` 这两个来源之间切换。
一些较旧的型号还会通过 WebSocket 公开已安装的应用程序，在这种情况下，来源列表会相应调整。

### 遥控器

该集成支持 `remote` 平台。通过该遥控器，您可以使用 `remote.send_command` 动作向电视发送按键命令。支持的按键因电视型号而异。

{% details "Full keycodes list" %}

#### 电源按键

键|描述
---|-----------
KEY_POWEROFF|关机
KEY_POWERON|开机
KEY_POWER|电源切换

____________

#### 输入按键

键|描述
---|-----------
KEY_SOURCE|来源
KEY_COMPONENT1|Component1
KEY_COMPONENT2|Component2
KEY_AV1|AV1
KEY_AV2|AV2
KEY_AV3|AV3
KEY_SVIDEO1|SVideo1
KEY_SVIDEO2|SVideo2
KEY_SVIDEO3|SVideo3
KEY_HDMI|HDMI
KEY_FM_RADIO|FM 收音机
KEY_DVI|DVI
KEY_DVR|DVR
KEY_TV|电视
KEY_ANTENA|模拟电视
KEY_DTV|数字电视
KEY_AMBIENT|环境模式

____________

#### 数字按键

键|描述
---|-----------
KEY_1|按键 1
KEY_2|按键 2
KEY_3|按键 3
KEY_4|按键 4
KEY_5|按键 5
KEY_6|按键 6
KEY_7|按键 7
KEY_8|按键 8
KEY_9|按键 9
KEY_0|按键 0

____________

#### 其他按键

键|描述
---|-----------
KEY_PANNEL_CHDOWN|3D
KEY_ANYNET|AnyNet+
KEY_ESAVING|节能
KEY_SLEEP|睡眠定时器
KEY_DTV_SIGNAL|DTV 信号

____________

#### 频道按键

键|描述
---|-----------
KEY_CHUP|频道加
KEY_CHDOWN|频道减
KEY_PRECH|上一个频道
KEY_FAVCH|收藏频道
KEY_CH_LIST|频道列表
KEY_AUTO_PROGRAM|自动搜台
KEY_MAGIC_CHANNEL|魔法频道

____________

#### 音量按键

键|描述
---|-----------
KEY_VOLUP|音量加
KEY_VOLDOWN|音量减
KEY_MUTE|静音

____________

#### 方向按键

键|描述
---|-----------
KEY_UP|向上导航
KEY_DOWN|向下导航
KEY_LEFT|向左导航
KEY_RIGHT|向右导航
KEY_RETURN|导航返回
KEY_ENTER|导航确认
KEY_EXIT|导航退出

____________

#### 媒体按键

键|描述
---|-----------
KEY_REWIND|快退
KEY_STOP|停止
KEY_PLAY|播放
KEY_FF|快进
KEY_REC|录制
KEY_PAUSE|暂停
KEY_LIVE|直播
KEY_QUICK_REPLAY|fnKEY_QUICK_REPLAY
KEY_STILL_PICTURE|fnKEY_STILL_PICTURE
KEY_INSTANT_REPLAY|fnKEY_INSTANT_REPLAY

____________

#### 画中画

键|描述
---|-----------
KEY_PIP_ONOFF|画中画开/关
KEY_PIP_SWAP|画中画交换
KEY_PIP_SIZE|画中画大小
KEY_PIP_CHUP|画中画频道加
KEY_PIP_CHDOWN|画中画频道减
KEY_AUTO_ARC_PIP_SMALL|画中画小
KEY_AUTO_ARC_PIP_WIDE|画中画宽
KEY_AUTO_ARC_PIP_RIGHT_BOTTOM|画中画右下
KEY_AUTO_ARC_PIP_SOURCE_CHANGE|画中画来源切换
KEY_PIP_SCAN|画中画扫描

____________

#### 模式

键|描述
---|-----------
KEY_VCR_MODE|VCR 模式
KEY_CATV_MODE|CATV 模式
KEY_DSS_MODE|DSS 模式
KEY_TV_MODE|电视模式
KEY_DVD_MODE|DVD 模式
KEY_STB_MODE|机顶盒模式
KEY_PCMODE|PC 模式

____________

#### 颜色按键

键|描述
---|-----------
KEY_GREEN|绿色
KEY_YELLOW|黄色
KEY_CYAN|青色
KEY_RED|红色

____________

#### 图文电视

键|描述
---|-----------
KEY_TTX_MIX|图文电视混合
KEY_TTX_SUBFACE|图文电视子画面

____________

#### 宽高比

键|描述
---|-----------
KEY_ASPECT|宽高比
KEY_PICTURE_SIZE|画面尺寸
KEY_4_3|宽高比 4:3
KEY_16_9|宽高比 16:9
KEY_EXT14|宽高比 3:4（备选）
KEY_EXT15|宽高比 16:9（备选）

____________

#### 画面模式

键|描述
---|-----------
KEY_PMODE|画面模式
KEY_PANORAMA|画面模式全景
KEY_DYNAMIC|画面模式动态
KEY_STANDARD|画面模式标准
KEY_MOVIE1|画面模式电影
KEY_GAME|画面模式游戏
KEY_CUSTOM|画面模式自定义
KEY_EXT9|画面模式电影（备选）
KEY_EXT10|画面模式标准（备选）

____________

#### 菜单

键|描述
---|-----------
KEY_MENU|菜单
KEY_TOPMENU|顶部菜单
KEY_TOOLS|工具
KEY_HOME|主页
KEY_CONTENTS|内容
KEY_GUIDE|指南
KEY_DISC_MENU|光盘菜单
KEY_DVR_MENU|DVR 菜单
KEY_HELP|帮助

____________

#### OSD

键|描述
---|-----------
KEY_INFO|信息
KEY_CAPTION|字幕
KEY_CLOCK_DISPLAY|时钟显示
KEY_SETUP_CLOCK_TIMER|设置时钟
KEY_SUB_TITLE|副标题

____________

#### 缩放

键|描述
---|-----------
KEY_ZOOM_MOVE|缩放移动
KEY_ZOOM_IN|放大
KEY_ZOOM_OUT|缩小
KEY_ZOOM1|缩放 1
KEY_ZOOM2|缩放 2

____________

#### 其他按键

键|描述
---|-----------
KEY_WHEEL_LEFT|滚轮左
KEY_WHEEL_RIGHT|滚轮右
KEY_ADDDEL|添加/删除
KEY_PLUS100|加 100
KEY_AD|AD
KEY_LINK|链接
KEY_TURBO|Turbo
KEY_CONVERGENCE|会聚
KEY_DEVICE_CONNECT|设备连接
KEY_11|按键 11
KEY_12|按键 12
KEY_FACTORY|工厂按键
KEY_3SPEED|按键 3SPEED
KEY_RSURF|按键 RSURF
KEY_FF_|FF_
KEY_REWIND_|REWIND_
KEY_ANGLE|角度
KEY_RESERVED1|保留 1
KEY_PROGRAM|节目
KEY_BOOKMARK|书签
KEY_PRINT|打印
KEY_CLEAR|清除
KEY_VCHIP|VChip
KEY_REPEAT|重复
KEY_DOOR|门
KEY_OPEN|打开
KEY_DMA|DMA
KEY_MTS|MTS
KEY_DNIe|DNIe
KEY_SRS|SRS
KEY_CONVERT_AUDIO_MAINSUB|音频主/副转换
KEY_MDC|MDC
KEY_SEFFECT|音效
KEY_PERPECT_FOCUS|PERPECT 对焦
KEY_CALLER_ID|来电显示
KEY_SCALE|缩放比例
KEY_MAGIC_BRIGHT|MagicBright
KEY_W_LINK|W 链接
KEY_DTV_LINK|DTV 链接
KEY_APP_LIST|应用列表
KEY_BACK_MHP|返回 MHP
KEY_ALT_MHP|备用 MHP
KEY_DNSe|DNSe
KEY_RSS|RSS
KEY_ENTERTAINMENT|娱乐
KEY_ID_INPUT|ID 输入
KEY_ID_SETUP|ID 设置
KEY_ANYVIEW|AnyView
KEY_MS|MS
KEY_MORE|
KEY_MIC|
KEY_NINE_SEPERATE|
KEY_AUTO_FORMAT|自动格式
KEY_DNET|DNET
KEY_MINUS|减号

____________

#### Auto Arc 按键

键|描述
---|-----------
KEY_AUTO_ARC_C_FORCE_AGING|
KEY_AUTO_ARC_CAPTION_ENG|
KEY_AUTO_ARC_USBJACK_INSPECT|
KEY_AUTO_ARC_RESET|
KEY_AUTO_ARC_LNA_ON|
KEY_AUTO_ARC_LNA_OFF|
KEY_AUTO_ARC_ANYNET_MODE_OK|
KEY_AUTO_ARC_ANYNET_AUTO_START|
KEY_AUTO_ARC_CAPTION_ON|
KEY_AUTO_ARC_CAPTION_OFF|
KEY_AUTO_ARC_PIP_DOUBLE|
KEY_AUTO_ARC_PIP_LARGE|
KEY_AUTO_ARC_PIP_LEFT_TOP|
KEY_AUTO_ARC_PIP_RIGHT_TOP|
KEY_AUTO_ARC_PIP_LEFT_BOTTOM|
KEY_AUTO_ARC_PIP_CH_CHANGE|
KEY_AUTO_ARC_AUTOCOLOR_SUCCESS|
KEY_AUTO_ARC_AUTOCOLOR_FAIL|
KEY_AUTO_ARC_JACK_IDENT|
KEY_AUTO_ARC_CAPTION_KOR|
KEY_AUTO_ARC_ANTENNA_AIR|
KEY_AUTO_ARC_ANTENNA_CABLE|
KEY_AUTO_ARC_ANTENNA_SATELLITE|

____________

#### 面板按键

键|描述
---|-----------
KEY_PANNEL_POWER|
KEY_PANNEL_CHUP|
KEY_PANNEL_VOLUP|
KEY_PANNEL_VOLDOW|
KEY_PANNEL_ENTER|
KEY_PANNEL_MENU|
KEY_PANNEL_SOURCE|
KEY_PANNEL_ENTER|

____________

#### 扩展按键

键|描述
---|-----------
KEY_EXT1|
KEY_EXT2|
KEY_EXT3|
KEY_EXT4|
KEY_EXT5|
KEY_EXT6|
KEY_EXT7|
KEY_EXT8|
KEY_EXT11|
KEY_EXT12|
KEY_EXT13|
KEY_EXT16|
KEY_EXT17|
KEY_EXT18|
KEY_EXT19|
KEY_EXT20|
KEY_EXT21|
KEY_EXT22|
KEY_EXT23|
KEY_EXT24|
KEY_EXT25|
KEY_EXT26|
KEY_EXT27|
KEY_EXT28|
KEY_EXT29|
KEY_EXT30|
KEY_EXT31|
KEY_EXT32|
KEY_EXT33|
KEY_EXT34|
KEY_EXT35|
KEY_EXT36|
KEY_EXT37|
KEY_EXT38|
KEY_EXT39|
KEY_EXT40|
KEY_EXT41|

某些代码在 2016 年及以后的电视上有所不同。例如，`KEY_POWEROFF` 在较新的电视上是 `KEY_POWER`。

代码列表提取自：<https://github.com/kdschlosser/samsungctl> 和 <https://github.com/jaruba/ha-samsungtv-tizen/blob/master/Key_codes.md>
{% enddetails %}

**发送命令序列的示例：**

```yaml
action: remote.send_command
target:
  device_id: 72953f9b4c9863e28ddd52c87dcebe05
data:
  command:
    - KEY_MENU
    - KEY_RIGHT
    - KEY_UP
    - KEY_UP
    - KEY_ENTER

```

## 已知限制

### 子网/VLAN 限制

Samsung Smart TV 不允许跨不同子网或 VLAN 的 WebSocket 连接。如果您的电视与 Home Assistant 不在同一子网中，集成将无法建立连接。可以通过使用 IP 伪装或代理来绕过此问题。

### H 和 J 型号

H 和 J 系列的部分电视使用加密协议，需要与电视手动配对。在尝试通过 WebSocket 连接发送命令时会自动检测到这一点，并触发相应的身份验证流程。

## 故障排除

### Samsung 电视不断请求授权

较新电视的默认设置是在每次连接尝试时都请求授权。

#### 解决方法

1. 在电视上，导航到 **Device connection manager**（设备连接管理器）> **Access notification**（访问通知）。
2. 将设置更改为 **First time only**（仅首次）。
3. 在 **Device connection manager**（设备连接管理器）> **Device list**（设备列表）中，清理 Home Assistant 之前的连接尝试记录。

完成这些更改后，电视应该不再在每次连接时请求授权。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
