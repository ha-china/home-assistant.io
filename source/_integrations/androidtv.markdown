---
description: 有关如何将 Android 和 Fire TV 设备集成到 Home Assistant 的说明。
ha_release: 0.7.6
ha_domain: androidtv
---

**Android Debug Bridge** {% term integration %} 允许您控制 Android 设备或 [Amazon Fire TV](https://www.amazon.com/b/?node=8521791011) 设备。

{% important %}
设置此 {% term integration %} 时，建议您不要使用 ADB 服务器，而应使用内置的 Python ADB 实现。这可以简化设置，并使问题排查更容易。如果此方法存在稳定性问题，则您可能希望尝试使用 ADB 服务器。有关更多信息，请参阅 [ADB 设置](#adb-setup) 部分。
{% endimportant %}

## 设备准备

要设置您的设备，您需要找到其 IP 地址并启用 ADB 调试。对于 Android 设备，请查阅您设备的文档。

对于 Fire TV 设备，说明如下：

- 在您的 Amazon Fire TV 上开启 ADB 调试：
  - 在主界面（启动器）上，选择“设置”。
  - 选择“我的 Fire TV”>“开发者选项”。
  - 选择“ADB 调试”。
- 查找 Amazon Fire TV 设备的 IP 地址：
  - 在主界面（启动器）上，选择“设置”。
  - 选择“我的 Fire TV”>“关于”>“网络”。

如果“设置”中没有“开发者选项”，请选择“我的 Fire TV”，并在“关于”上按按钮七次。请注意，在某些 Fire TV 设备上（例如 Insignia F30 系列），在您登录设备上的 Amazon 账户之前，无法启用“开发者选项”。

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}
{% configuration_basic %}
配置应用程序列表:
  description: 在此处可以定义后端库不会自动检测到的应用程序，其中键是应用 ID，值是将显示在 UI 中的应用名称。如果未提供名称，并且启用了 `Exclude apps with unknown name` 选项，则该应用将永远不会显示在源列表中。
将正在运行的应用检索为源列表:
  description: "是否将正在运行的应用检索为源列表。如果选中此选项，将检索正在运行的应用并将其用作源。如果未选中，则只有一个源：当前应用。"
排除名称未知的应用:
  description: "从源列表中排除名称未知的应用。如果选中此选项，则源中只会列出在 `Configured Application List` 选项中配置的应用。"
用于专辑封面截屏的间隔（分钟）:
  description: "每隔多少分钟对设备截屏一次并将其显示为专辑封面。当前台应用发生变化时，也会进行新的截屏。截屏可能会使某些设备变慢。设置为 0 可将其关闭。默认值为 5，最大值为 15。"
ADB shell 关闭命令:
  description: "用于覆盖默认关闭命令的 ADB shell 命令。留空以使用默认值。"
ADB shell 开启命令:
  description: "用于覆盖默认开启命令的 ADB shell 命令。留空以使用默认值。"
配置状态检测规则:
  description: 在此处可以配置规则列表，其中规则键是应用 ID，值是状态检测规则列表。例如，检测规则的有效值为 `["standby", {"playing":{"media_session_state":4}}, {"paused":{"media_session_state":3, "wake_lock_size":4}}]`。请注意，规则值必须始终放在方括号（`[...]`）内。有关更多信息，请参阅[自定义状态检测](#custom-state-detection)部分。
{% endconfiguration_basic %}

## ADB 设置

此集成通过向您的 Android / Fire TV 设备发送 ADB 命令来工作。有两种方法可以实现这一点。

{% important %}
首次连接到您的设备时，您的 Android / Fire TV 上会出现一个对话框，要求您批准连接。勾选“始终允许从此设备连接”复选框，然后点击“确定”。
{% endimportant %}

### 1. Python ADB 实现

默认方法是使用 `adb-shell` Python 包连接到您的设备。从 Home Assistant 0.101 起，如果身份验证需要密钥，而 `ADB Key` 设置选项未提供该密钥，则 Home Assistant 会为您生成一个密钥。

在 Home Assistant 0.101 之前，此方法对较新的设备效果不佳。已经努力解决这些问题，但如果您遇到问题，则应使用 ADB 服务器选项。

### 2. ADB 服务器

第二种选择是使用 ADB 服务器连接到您的 Android 和 Fire TV 设备。

使用此方法，Home Assistant 会将 ADB 命令发送到服务器，服务器随后将这些命令发送到 Android / Fire TV 设备，并向 Home Assistant 报告。要使用此选项，请将 `adb_server_ip` 选项添加到您的配置中。如果您在与 Home Assistant 相同的机器上运行服务器，则可以将此值设置为 `127.0.0.1`。

## ADB 故障排查

如果您的 Android 或 Fire TV 设备设置失败，则可能是您的 ADB 连接存在问题。以下是一些可能的原因。

1. 设备的 IP 地址不正确。

2. 您的设备上未启用 ADB。

3. 您已从另一台设备通过 ADB 连接到该 Android / Fire TV。只能连接一台设备，因此请断开另一台设备，重启 Android / Fire TV（以确保万无一失），然后重启 Home Assistant。

4. 您需要批准 ADB 连接；请参阅上文 [ADB 设置](#adb-setup) 部分中的说明。

5. 某些 Android 设备（例如运行 Android TV 的 Philips 电视）仅通过其 Wi-Fi 接口接受初始 ADB 连接请求。如果您的电视使用有线连接，则需要将其连接到 Wi-Fi 并再次尝试初始连接。一旦通过 Wi-Fi 授予身份验证，您也可以通过有线接口连接到电视。

6. 如果您的设备断开 Wi-Fi，导致 ADB 连接中断并使 {% term entity %} 在 Home Assistant 中变为不可用，您可以安装唤醒锁定实用程序（例如 [Wakelock](https://github.com/d4rken/wakelock-revamp)）来防止这种情况发生。一些用户报告了 Xiaomi Mi Box 设备的此问题。

7. 如果您使用上文提到的 [Python ADB 实现](#1-python-adb-implementation) 方法，则较新的设备可能存在一些问题。在这种情况下，您应改用 [ADB 服务器](#2-adb-server) 方法。

{% details "The device only offers wireless debugging" %}

某些搭载较新 Android 版本的设备仅提供**无线调试**，而不是端口 5555 上的 ADB。该屏幕上显示的连接端口不是 5555，并且可能会变化。要将此类设备切换到端口 5555，请使用安装了 [Android SDK Platform Tools](https://developer.android.com/tools/releases/platform-tools) 的计算机：

1. 在设备上，开启**无线调试**。
2. 选择**使用配对码配对设备**。使用该处显示的地址运行以下命令，并在提示时输入配对码：

   ```bash
   adb pair <ip>:<pairing_port>
   ```

3. 返回主**无线调试**屏幕。它会显示一个使用不同端口的地址。连接到该地址：

   ```bash
   adb connect <ip>:<port>
   ```

4. 将 ADB 切换到端口 5555。与**无线调试**不同，端口 5555 上的连接未加密，因此仅在您信任的网络上使用：

   ```bash
   adb -s <ip>:<port> tcpip 5555
   ```

5. 在 Home Assistant 中，使用设备的 IP 地址和端口 5555 设置该集成。

不同设备和软件版本的行为有所不同，并且您可能需要在设备重启后重复这些步骤。有关更多信息，请参阅 [Android Debug Bridge 文档](https://developer.android.com/tools/adb)。

{% enddetails %}

## 设备不可用

某些设备（例如 Insignia F30 系列）在关机后会从网络中消失。这表现为设备在 Home Assistant 中变为不可用（日志显示 TCP 超时错误）、从网络中消失，并且不响应 ping。通常，在关机状态下，每小时中约有 50 分钟会出现这种情况。可以通过在设备上打开“设置”应用，并使用“显示和声音”->“电源控制”->“电视屏幕关闭时的语音命令”来修复此问题。将此值更改为“开启”，并接受有关功耗增加的警告。这将使设备始终保持监听网络，以便可以通过 Home Assistant 将其开启。请注意，在拔下电源或断电后，需要先手动开启设备一次，此设置才会再次生效。

## 启动和停止应用

`media_player.select_source` 动作允许您在设备上启动应用。将应用 ID 作为 `source` 提供。您还可以通过在应用 ID 前加上 `!` 来停止应用。例如，您可以定义 [脚本](/home-assistant/docs/script/) 来按如下方式启动和停止 Netflix：

```yaml
start_netflix:
  sequence:
  - action: media_player.select_source
    target:
      entity_id: media_player.fire_tv_living_room
    data:
      source: "com.netflix.ninja"

stop_netflix:
  sequence:
  - action: media_player.select_source
    target:
      entity_id: media_player.fire_tv_living_room
    data:
      source: "!com.netflix.ninja"
```

{% include integrations/actions.md %}

## 自定义状态检测

Android Debug Bridge {% term integration %} 通过定期轮询 Android / Fire TV 设备并收集少量属性来工作。不幸的是，没有一种所有应用都遵循的标准 API 来确定设备状态。相反，后端 `androidtv` 包使用其收集的三个属性来确定状态：`audio_state`、`media_session_state` 和 `wake_lock_size`。确定状态的正确逻辑因当前应用而异，后端 `androidtv` 包为少数应用实现了特定于应用的状态检测逻辑。当然，为 `androidtv` 包中的每个应用实现自定义逻辑并不可行。此外，正确的状态检测逻辑可能因设备和设备配置而异。

此问题的解决方案是 `state_detection_rules` 配置参数，它允许您提供自己的状态检测规则。键是应用 ID，值是按顺序评估的规则列表。有效规则包括：

- `'standby'`、`'playing'`、`'paused'`、`'idle'` 或 `'off'`
  - 如果这不是映射，则当此应用是当前应用时，将始终报告此状态
  - 如果这是一个映射，则其条目是将要检查的条件。如果所有条件都为真，则将报告此状态。有效条件涉及 3 个属性（参见上面的示例配置）：
    1. ``'media_session_state'``
    2. ``'audio_state'``
    3. ``'wake_lock_size'``
- `'media_session_state'` = 尝试使用 `media_session_state` 属性来确定状态
- `'audio_state'` = 尝试使用 `audio_state` 属性来确定状态

要确定这些规则应该是什么，您可以使用 [ADB 命令](/home-assistant/actions/androidtv.adb_command/) 动作并搭配命令 `GET_PROPERTIES`。

## 遥控器

此集成支持 `remote` 平台。遥控器允许您使用 `remote.send_command` 动作向设备发送命令。您可以向 Android / Fire TV 设备发送按键或 ADB shell 命令。支持的按键因 Android 型号和版本而异。

{% details "Full keycodes list" %}

**电源键**
按键|描述
---|-----------
"POWER"|电源切换
"SLEEP"|睡眠模式
"RESUME"|恢复
"SUSPEND"|挂起模式
"WAKEUP"|唤醒
____________

**输入键**
按键|描述
---|-----------
"COMPONENT1"|分量 1
"COMPONENT2"|分量 2
"COMPOSITE1"|复合 1
"COMPOSITE2"|复合 2
"HDMI1"|HDMI 输出端口 1
"HDMI2"|HDMI 输出端口 2
"HDMI3"|HDMI 输出端口 3
"HDMI4"|HDMI 输出端口 4
"INPUT"|切换输入
"SAT"|卫星
"VGA"|VGA
_____________

**音量键**
按键|描述
---|-----------
"VOLUME_DOWN"|音量减小
"VOLUME_UP"|音量增大
"MUTE"|静音
________________

**颜色键**
按键|描述
---|-----------
"BLUE"|蓝色
"GREEN"|绿色
"YELLOW"|黄色
"RED"|红色
_____________

**其他键**
按键|描述
---|-----------
"BACK"|返回
"CENTER"|中央
"DOWN"|向下
"END"|结束
"ENTER"|回车
"ESCAPE"|退出
"FAST_FORWARD"|快进
"HOME"|主页
"LEFT"|向左
"MENU"|菜单
"MOVE_HOME"|移动主页
"PAIRING"|配对
"REWIND"|快退
"RIGHT"|向右
"SEARCH"|搜索
"SETTINGS"|设置
"SYSDOWN"|系统向下
"SYSLEFT"|系统向左
"SYSRIGHT"|系统向右
"SYSUP"|系统向上
"TEXT"|文本
"TOP"|顶部
"UP"|向上

{% enddetails %}

您还可以使用语法 `input keyevent {key}` 发送其他 Android 按键，将 `{key}` 替换为 Android 数字按键事件。有关详细信息，请参阅 [Android TV KeyEvent](https://developer.android.com/reference/android/view/KeyEvent)。

**发送命令序列的示例：**

```yaml
action: remote.send_command
target:
  device_id: 12345f9b4c9863e28ddd52c87dcebe05
data:
  command:
    - MENU
    - RIGHT
    - UP
    - UP
    - ENTER

```
