---
title: "发送命令"
action: shelly.command
domain: shelly
description: "向 Shelly 设备发送命令并返回设备的响应。"
response: optional
since: "2026.12"
related_actions:
  - shelly.get_kvs_value
  - shelly.set_kvs_value
---

**发送命令**（Send command）动作直接向 Shelly 设备发送一条命令，并返回设备的响应。当您想使用某个在 Home Assistant 中没有对应 {% term entity %} 或动作的设备功能时，这会非常方便，例如设备上运行的定时器、某项设备设置，或设备上存储的定时计划列表。

您需要提供命令，并在需要时提供其参数。这些命令由设备定义，而不是由 Home Assistant 定义，并且取决于您的 [Shelly 设备的代数](/home-assistant/integrations/shelly/#shelly-device-generations)：

- **第二代及之后**：命令是方法的名称，例如 `Switch.Set`。请参阅 [第二代及之后的 Shelly API 参考](https://shelly-api-docs.shelly.cloud/gen2/)。
- **第一代**：命令是 HTTP 端点，例如 `relay/0`。请参阅 [第一代的 Shelly API 参考](https://shelly-api-docs.shelly.cloud/gen1/)。

{% caution %}
命令可能会更改设备的配置，包括 Home Assistant 用来连接设备的设置，例如 Wi-Fi 和身份验证。在发送命令之前，请先在 Shelly API 参考中查看该命令。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中发送命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索 **发送命令**，并选择来自 Shelly 的那一项。
6. 将 **设备** 设置为该 Shelly 设备，将 **命令** 设置为要发送的命令。
7. 如果命令需要参数，请打开 **参数**，并以键值对的形式输入它们。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要向其发送命令的 Shelly 设备。
Command:
  description: 要发送的命令。对于第二代及之后的设备，这是方法名称，例如 Switch.Set。对于第一代设备，这是 HTTP 端点，例如 relay/0。
Parameters:
  description: 命令的参数，以一个或多个键值对的形式表示。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `shelly.command`。一个打开开关并让设备在 30 秒后自动将其关闭的基本示例如下：

{% example %}
action: |
  action: shelly.command
  data:
    device_id: abcdef0123456789abcdef0123456789
    command: "Switch.Set"
    params:
      id: 0
      on: true
      toggle_after: 30
{% endexample %}

定时器在设备上运行，因此即使 Home Assistant 或您的 Wi-Fi 网络不可用，开关也会关闭。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要向其发送命令的 Shelly 设备。
  required: true
  type: string
command:
  description: 要发送的命令。对于第二代及之后的设备，这是方法名称，例如 `Switch.Set`。对于第一代设备，这是 HTTP 端点，例如 `relay/0`。
  required: true
  type: string
params:
  description: 命令的参数，以一个或多个键值对的形式表示。
  required: false
  type: map
{% endoptions_yaml %}

## 响应数据

此动作可以返回设备的响应。其内容取决于命令，因此字段因命令而异。如果设备没有返回任何内容，则响应是一个空映射（`{}`）。

使用响应是可选的。要捕获响应，请设置一个 `response_variable` 并在后续步骤中使用它。此示例列出设备能够看到的 Wi-Fi 网络及其信号强度：

{% example %}
action: |
  action: shelly.command
  data:
    device_id: abcdef0123456789abcdef0123456789
    command: "WiFi.Scan"
  response_variable: result
{% endexample %}

## 第一代设备的命令

在第一代设备上，命令是 HTTP 端点，参数作为请求的查询字符串发送。此示例关闭设备的状态 LED：

{% example %}
action: |
  action: shelly.command
  data:
    device_id: abcdef0123456789abcdef0123456789
    command: "settings"
    params:
      led_status_disable: true
{% endexample %}

命令开头的斜杠是允许的，因此 `/relay/0` 和 `relay/0` 是同一个命令。每个参数值必须是文本、数字或布尔值。第一代设备不支持嵌套值，例如映射或列表。

## 其他须知

- 可用的命令及其参数由设备定义，而不是由 Home Assistant 定义。在某个 Shelly 型号上有效的命令在另一个型号上可能不存在。
- 在第二代及之后的设备上，参数会原样传递给设备，因此可以包含嵌套值。
- 只有管理员可以直接运行此动作。使用它的自动化和脚本不受影响。
- 大部分时间处于休眠状态的电池供电设备不受支持。此动作对这些设备会返回错误。
- 会重置设备的命令是不允许的，Home Assistant 不会发送它们：第二代及之后设备上的 `Shelly.FactoryReset` 和 `Shelly.ResetWiFiConfig`，以及第一代设备上带有 `reset` 参数的 `settings`。
- 当为 Shelly 集成开启[调试日志](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)时，命令、其参数和响应会被写入日志。这包括敏感参数，例如 Wi-Fi 密码。在分享日志之前，请先检查您的日志。

## 故障排除

如果动作失败，错误消息会告诉您原因：

- **Command ... is not allowed for ...**：该命令是 Home Assistant 不会发送的重置命令之一。
- **... is a sleeping device and does not support commands**：该设备由电池供电且大部分时间处于休眠状态，因此 Home Assistant 无法按需连接到它。
- **Command parameters for ... must be text, number or boolean values**：第一代设备的某个参数包含嵌套值。
- **Command ... failed for ... with error ...**：第二代或之后的设备拒绝了该命令。错误代码和消息来自设备，描述了问题所在，例如缺少参数或未知方法。
- **Command ... failed for ... with HTTP status ...**：第一代设备拒绝了该命令。状态 404 表示该端点在设备上不存在。状态 400 表示某个参数无效。
- **Device communication error occurred for ...**：Home Assistant 无法连接到设备。请检查设备是否已通电并连接到您的网络，然后重试。
- **Authentication failed for ..., please update your credentials**：设备不再接受存储的凭据。前往 {% my integrations title="**设置** > **设备与服务**" %}，并在 Home Assistant 询问时为该设备输入新的凭据。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：让水泵运行固定时间

当您每天早上给花园浇水时，可以让设备自行关闭水泵。由于定时器在设备上运行，即使 Home Assistant 或您的 Wi-Fi 网络不可用，水泵也会在 10 分钟后停止。

- **触发器**：时间
  - **时间**：06:00
- **动作**：Shelly：发送命令
  - **设备**：花园水泵
  - **命令**：Switch.Set
  - **参数**：`id: 0`、`on: true`、`toggle_after: 600`

{% details "让水泵运行固定时间的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run the garden pump for 10 minutes"
  triggers:
    - trigger: time
      at: "06:00:00"
  actions:
    - action: shelly.command
      data:
        device_id: abcdef0123456789abcdef0123456789
        command: "Switch.Set"
        params:
          id: 0
          on: true
          toggle_after: 600
{% endexample %}

{% enddetails %}

### 自动化：夜间使用更短的自动关闭定时器

当 Shelly 开关自动关闭走廊的灯时，您可以更改灯保持开启的时长。此自动化在一天结束时将设备的自动关闭定时器设置为 2 分钟。

- **触发器**：时间
  - **时间**：23:00
- **动作**：Shelly：发送命令
  - **设备**：走廊灯
  - **命令**：Switch.SetConfig
  - **参数**：`id: 0`，以及一个包含 `auto_off: true` 和 `auto_off_delay: 120` 的 `config`

{% details "夜间使用更短自动关闭定时器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Shorten the hallway light auto-off timer at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: shelly.command
      data:
        device_id: abcdef0123456789abcdef0123456789
        command: "Switch.SetConfig"
        params:
          id: 0
          config:
            auto_off: true
            auto_off_delay: 120
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
