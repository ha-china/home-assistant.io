---
description: 将 Sleep as Android 与 Home Assistant 集成的说明。
ha_release: 2025.9
ha_domain: sleep_as_android
---

**Sleep as Android** {% term integration %} 将 Sleep as Android 应用连接到 Home Assistant，让您可以基于闹钟或睡眠周期事件触发自动化。

## 关于 Sleep as Android

[**Sleep as Android**](https://sleep.urbandroid.org/) 是一款具有睡眠周期追踪功能的智能闹钟，并拥有众多其他功能来分析和改善睡眠习惯。它仅适用于 Android 设备，可从 [Google Play](https://play.google.com/store/apps/details?id=com.urbandroid.sleep) 下载。

## 如何使用此集成

Sleep as Android 集成允许您触发与睡眠相关的自动化。您可以在睡眠追踪开始或停止时触发动作，例如调暗灯光或调整恒温器设置。闹钟事件让您可以对贪睡或关闭闹钟做出响应——例如启动晨间例程，或在闹钟被跳过时发送通知。此外，您还可以对特定睡眠阶段或声音检测（例如打鼾或婴儿啼哭）做出反应，或监测睡眠呼吸暂停等关键状况。

## 前提条件

此集成使用 webhook 从 Sleep as Android 接收事件。默认情况下，webhook 触发器只能从与 Home Assistant 处于同一网络的设备访问。如果您想在离开家庭网络时也能接收事件，必须启用远程访问，可以通过添加[远程 URL](/home-assistant/docs/configuration/remote/) 或使用 [Home Assistant Link](https://www.nabucasa.com/config/webhooks/) 来实现。

设置集成的步骤：

1. 最好在您想要连接到 Sleep as Android 集成的设备上打开 Home Assistant 并开始设置。
2. 在设置过程中会显示一个 URL。记下该 URL 并将其复制到剪贴板。
3. 打开 Sleep as Android 应用，前往 {% icon "mdi:cog" %} **Settings**（设置）> **Services**（服务）> **Automation**（自动化）> **Webhooks**。
4. 打开开关以启用 webhook，并将剪贴板中的 webhook URL 粘贴到 URL 字段中。

{% note %}

要在离家时接收来自 Sleep as Android 的更新，您的 Home Assistant 实例必须可以远程访问。  
您可以通过为 Home Assistant 配置远程 URL 或使用 Home Assistant Link 来启用此功能。  

在设置 Sleep as Android 集成时，如果当时远程访问可用，webhook 将使用您的外部或云端 URL 创建。  
如果您的实例在设置期间无法远程访问，webhook 将改用您的内部 URL。  
在这种情况下，一旦配置了远程访问，您需要手动更新 webhook 以使用您的远程 URL。

{% endnote %}

{% tip %}

如果您滚动到顶部并选择 **Events**（事件），可以单独选择或取消选择 Sleep as Android 应用应触发的事件。

{% endtip %}

{% include integrations/config_flow.md %}

## 传感器

- **Next alarm**（下一个闹钟）：即将到来的闹钟的计划时间。  
- **Alarm label**（闹钟标签）：分配给下一个闹钟的标签或描述。

## 事件

该集成提供多种事件实体，用于显示来自 Sleep as Android 的最新事件。

### 闹钟

与闹钟功能相关的事件。

| 事件类型            | 描述                |
| ------------------- | -------------------------- |
| `alert_dismiss`     | 闹钟已关闭            |
| `alert_start`       | 闹钟已开始              |
| `rescheduled`       | 闹钟已重新安排          |
| `skip_next`         | 闹钟已跳过              |
| `snooze_clicked`    | 贪睡中                   |
| `snooze_canceled`   | 贪睡已取消          |

### 智能唤醒

与智能唤醒功能相关的事件。

| 事件类型                  | 描述                |
| ------------------------- | -------------------------- |
| `before_smart_period`     | 智能唤醒前 45 分钟 |
| `smart_period`            | 智能唤醒已开始      |

### 用户通知

与用户通知相关的事件。

| 事件类型                  | 描述     |
| ------------------------- | --------------- |
| `wake_up_check`           | 起床检查   |
| `show_skip_next_alarm`    | 跳过下一个闹钟 |
| `time_to_bed_alarm_alert` | 就寝时间     |

### 睡眠健康

与睡眠健康相关的事件。

| 事件类型      | 描述            |
| ------------- | ---------------------- |
| `antisnoring` | 防打鼾已触发 |
| `apnea_alarm` | 检测到睡眠呼吸暂停   |

### 摇篮曲

与摇篮曲（Lullaby）功能相关的事件。

| 事件类型      | 描述                     |
| ------------- | ------------------------------- |
| `start`       | 摇篮曲开始播放         |
| `stop`        | 摇篮曲停止播放         |
| `volume_down` | 摇篮曲开始降低音量 |

### 睡眠阶段

进入新睡眠阶段时的事件。

| 事件类型      | 描述 |
| ------------- | ----------- |
| `awake`       | 已醒来     |
| `deep_sleep`  | 深度睡眠  |
| `light_sleep` | 浅度睡眠 |
| `not_awake`   | 已入睡 |
| `rem`         | REM 睡眠   |

{% warning %}

基于睡眠阶段事件进行自动化时请务必谨慎，尤其是深度和浅度睡眠，因为它们在整晚可能会触发大量事件，并且它们可能与最终的睡眠图表不完全对应，因为 Sleep as Android 只有使用整晚数据才能可靠地检测睡眠阶段。

{% endwarning %}

### 睡眠追踪

与睡眠追踪功能相关的事件。

| 事件类型   | 描述      |
| ---------- | ---------------- |
| `paused`   | 追踪已暂停  |
| `resumed`  | 追踪已恢复 |
| `started`  | 追踪已开始 |
| `stopped`  | 追踪已停止 |

### 声音识别

在睡眠追踪期间检测到特定声音时触发的事件。

| 事件类型   | 描述          |
| ---------- | -------------------- |
| `baby`     | 婴儿啼哭          |
| `cough`    | 咳嗽或打喷嚏 |
| `laugh`    | 笑声             |
| `snore`    | 打鼾              |
| `talk`     | 说话              |

### 时差预防

在睡眠追踪期间检测到特定声音时触发的事件。

| 事件类型        | 描述                |
| --------------- | -------------------------- |
| `jet_lag_start` | 时差预防已开始 |
| `jet_lag_stop`  | 时差预防已停止 |

## 自动化

以下是一个自动化示例：当您的 Sleep as Android 闹钟开始响铃时，您的卧室窗帘将自动打开。

```yaml
alias: Open window blinds on Alarm
triggers:
  - trigger: state
    entity_id:
      - event.sleep_as_android_alarm_clock
    attribute: event_type
    to: alert_start
    not_from: unavailable
conditions:
  - condition: state
    entity_id: person.user1
    state: home
actions:
  - action: cover.open_cover
    target:
      entity_id: cover.bedroom_blinds
mode: single
```

## 通过 Home Assistant 控制 Sleep as Android

**Sleep as Android** 应用可以通过其 [Intent API](https://sleep.urbandroid.org/docs/devs/intent_api.html) 进行自动化，让您可以执行以下操作：

- 启用或禁用闹钟
- 贪睡或关闭闹钟
- 开始、停止或暂停睡眠追踪
- 停止摇篮曲播放

得益于支持[广播 intent](https://companion.home-assistant.io/docs/notifications/notification-commands#broadcast-intent) 的 **Home Assistant Companion App for Android**，您可以直接从 Home Assistant 触发这些操作。

为了更加便捷，您可以导入以下蓝图。它支持几乎所有 Sleep as Android 的操作，因此您无需编写任何自定义脚本即可自动化您的睡眠例程：

{% blueprint_example blueprint="sleep_as_android/sleep_as_android_trigger_app_actions.yaml" %}

## 数据更新

每当触发事件时，此集成都会从 Sleep as Android 应用接收推送更新。如果没有事件发生，显示的数据可能会过时。

## 已知限制

- 如果在事件推送时 Home Assistant 无法访问，例如您在离家且没有远程访问的情况下，Sleep as Android 集成将错过该更新。应用不会重试发送。

- 该集成不支持控制 Sleep as Android 应用，例如设置闹钟时间或关闭闹钟。

## 故障排除

**Sleep as Android** 集成通过您的 Sleep as Android 应用向 webhook 推送来接收更新。如果遇到问题，请验证您的 Home Assistant 是否可以从手机访问。

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即停止调试日志记录（*调试日志文件将自动开始下载*）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

此集成可以通过以下步骤移除：

{% include integrations/remove_device_service.md %}

4. 打开 Sleep as Android 应用，前往 {% icon "mdi:cog" %} **Settings**（设置）> **Services**（服务）> **Automation**（自动化）> **Webhooks**。关闭 webhook 并移除该 URL。
