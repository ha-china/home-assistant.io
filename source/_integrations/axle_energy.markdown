---
description: 关于如何在 Home Assistant 中使用 Axle Energy 电网事件计划的说明。
ha_release: '2026.10'
ha_domain: axle_energy
---

**Axle Energy** {% term integration "integration 集成" %} 会显示您的 [Axle Energy](https://www.axle.energy/) 账户的电网事件计划。您可以在自动化中使用事件方向以及开始和结束时间，为导入或导出事件做好准备。

## 前提条件

您需要一个能够访问 Home Assistant 身份验证令牌的 Axle 账户。Axle 以 **Events Only**（仅事件）模式提供此令牌。

要创建令牌：

1. 登录您的 Axle 账户并打开 **Account Settings**（账户设置）。
2. 打开 [**Home Assistant** 部分](https://vpp.axle.energy/app/account/home-assistant)。
3. 选择 **Generate Token**（生成令牌）。
4. 复制该令牌，以便在设置过程中使用。

如果 **Home Assistant** 部分不可用，请检查您的账户模式，并参考 [Axle 的 Home Assistant 设置说明](https://vpp.axle.energy/landing/home-assistant)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "输入在您的 Axle 账户中生成的 Home Assistant 令牌。请单独粘贴令牌，不要带有 `Bearer ` 前缀。"
{% endconfiguration_basic %}

## 重新配置

您可以随时重新检查现有的 Axle Energy 令牌或替换它：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **Axle Energy**，然后打开要更新的条目的三点菜单。选择 **重新配置**。
2. 如果您要替换令牌，请打开 [Axle 账户的 **Home Assistant** 部分](https://vpp.axle.energy/app/account/home-assistant)。如果 **Generate Token**（生成令牌）可用，请选择它，然后复制令牌。
3. **API key** 字段会预填充当前令牌。保持不变以重新检查令牌，或将其替换为您复制的令牌。不要包含 `Bearer ` 前缀。
4. 选择 **提交**。

Home Assistant 会在更新条目之前验证令牌。如果令牌无效或已被其他条目使用，则会显示错误，并且表单保持打开状态，以便您输入其他令牌。您已保存的令牌保持不变。成功更新会保留该条目的传感器和实体 ID，因此您的自动化可以继续使用它们。每个已配置的数据源都需要自己的令牌。

## 支持的功能

每个已配置的数据源都会创建一个服务设备，其中包含以下实体：

- **Participation**（参与）显示您的 Axle 账户是 **Opted in**（已加入）还是 **Opted out**（已退出）。即使没有安排事件，该状态也可用。
- **Event in progress**（事件进行中）从参与的导入或导出事件开始直到其结束期间处于开启状态。在事件之前和之后、没有安排事件时，或者您的账户已退出时，它处于关闭状态。
- **Event type**（事件类型）显示已发布的事件是请求从电网导入还是向电网导出。
- **Event start**（事件开始）显示事件的开始时间。
- **Event end**（事件结束）显示事件的结束时间。
- **Events**（事件）显示当前或下一个已公布的定时事件。其摘要为 **Import**（导入）或 **Export**（导出）。当没有已知事件时（包括您已退出的情况），日历为空。

您会在配置的时区中看到事件时间戳。您可以在自己的自动化中将时间戳传感器与[时间触发器](/home-assistant/docs/automation/trigger/#time-trigger)一起使用。[日历集成文档](/home-assistant/integrations/calendar/#automation)展示了如何使用开始和结束触发器，包括偏移量。

## Axle Energy 自动化示例

使用事件时间戳根据从 Axle 收到的最新事件信息来安排通知。在 {% my automations title="**设置** > **自动化与场景**" %} 中创建一个自动化，并使用下方的触发器、条件和动作。

{% include docs/paste_yaml_tip.md %}

### 自动化：导出事件开始时通知

此示例在计划的导出事件开始时在 Home Assistant 中创建一条通知。

- **触发器**：时间，使用 Axle Energy 的 **Event start**（事件开始）传感器
- **条件**：状态，将 Axle Energy 的 **Event type**（事件类型）传感器设置为 `export`
- **动作**：Persistent Notification：创建持久通知
  - **消息**：`Your Axle export event is starting.`

{% details "导出事件通知的 YAML 示例" %}

如果您已重命名 Axle 传感器，请替换实体 ID。

{% example %}
automation: |
  alias: "Notify when an Axle export event starts"
  triggers:
    - trigger: time
      at: sensor.axle_energy_event_start
  conditions:
    - condition: state
      entity_id: sensor.axle_energy_event_type
      state: "export"
  actions:
    - action: persistent_notification.create
      data:
        message: "Your Axle export event is starting."
{% endexample %}

{% enddetails %}

### 自动化：事件结束时通知

此示例在导入或导出事件的计划结束时间创建一条通知。

- **触发器**：时间，使用 Axle Energy 的 **Event end**（事件结束）传感器
- **动作**：Persistent Notification：创建持久通知
  - **消息**：`Your Axle event has reached its scheduled end.`

{% details "事件结束通知的 YAML 示例" %}

如果您已重命名 Axle 传感器，请替换实体 ID。

{% example %}
automation: |
  alias: "Notify when an Axle event ends"
  triggers:
    - trigger: time
      at: sensor.axle_energy_event_end
  actions:
    - action: persistent_notification.create
      data:
        message: "Your Axle event has reached its scheduled end."
{% endexample %}

{% enddetails %}

### 自动化：导出事件开始前一小时通知

此示例在计划的 Axle 导出事件开始前一小时创建一条持久通知。

- **触发器**：时间，使用 Axle Energy 的 **Event start**（事件开始）传感器
- **条件**：状态，将 Axle Energy 的 **Event type**（事件类型）传感器设置为 `export`
- **动作**：Persistent Notification：创建持久通知
  - **消息**：`Your Axle export event starts in one hour.`

要在 UI 中设置提醒，请在 **时间** 触发器中选择 **日期/时间辅助元素或时间戳类传感器的值**，选择您的 **Event start**（事件开始）传感器，并在 **偏移量** 中输入 `-01:00:00`。要在事件开始前两小时发送提醒，请将偏移量更改为 `-02:00:00`，并将自动化别名和通知消息更新为两小时。

{% details "导出事件提醒的 YAML 示例" %}

如果您已重命名 Axle 传感器，请替换实体 ID。

{% example %}
automation: |
  alias: "Notify one hour before an Axle export event"
  triggers:
    - trigger: time
      at:
        entity_id: sensor.axle_energy_event_start
        offset: "-01:00:00"
  conditions:
    - condition: state
      entity_id: sensor.axle_energy_event_type
      state: "export"
  actions:
    - action: persistent_notification.create
      data:
        message: "Your Axle export event starts in one hour."
{% endexample %}

{% enddetails %}

## 模板辅助元素示例

您可以从 Axle Energy 时间戳传感器创建可选的模板辅助元素。这些辅助元素独立于该集成创建的实体。

### 今天晚些时候的事件

创建一个可选的、用户创建的[模板辅助元素](/home-assistant/integrations/template/#creating-a-template-helper-from-the-user-interface)，用于显示下一个 Axle Energy 事件是否在今天晚些时候开始。该辅助元素独立于 Axle Energy 实体。当没有事件、时间戳无效、事件不在今天，或者其开始时间已过时，它显示 **关闭**。当源传感器不可用时，它显示 **不可用**。

{% details "创建一个今天晚些时候的事件辅助元素" %}

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 并选择 **创建辅助元素**。
2. 选择 **模板**，然后选择 **二进制传感器**。
3. 输入 `Axle Energy event later today` 作为 **名称**。
4. 将以下内容粘贴到 **状态** 中。如果您已重命名 Axle 传感器，请替换实体 ID。

{% example %}
template: |
  {% set raw = states('sensor.axle_energy_event_start') %}
  {% set start = as_timestamp(raw, none) %}
  {% set current = as_timestamp(now()) %}
  {% set local_now = as_local(as_datetime(current)) %}
  {% if raw == 'unknown' %}
    {{ false }}
  {% elif start is not none %}
    {% set event_date = as_local(as_datetime(start)).date() %}
    {{ event_date == local_now.date()
       and start > current }}
  {% else %}
    {{ false }}
  {% endif %}
{% endexample %}

5. 展开 **附加选项**，并将以下内容粘贴到 **可用性** 中，使用相同的实体 ID。

{% example %}
template: |
  {{ not is_state('sensor.axle_energy_event_start', 'unavailable') }}
{% endexample %}

6. 选择 **提交**。然后您可以将该辅助元素添加到您的仪表盘。

{% enddetails %}

该辅助元素在其源传感器变化时以及每分钟开始时更新。它使用事件时间戳检查开始时间是否仍在未来，并使用本地日历日期确定事件是否在今天。无效的时间戳会被处理为 **关闭**，而不会导致模板错误。

### 距事件开始的分钟数

要进行数字倒计时，您可以从现有的 **Event start**（事件开始）和 **Event end**（事件结束）传感器创建一个可选的[模板辅助元素](/home-assistant/integrations/template/#creating-a-template-helper-from-the-user-interface)。该辅助元素独立于 Axle Energy 集成创建的实体。

它显示距事件开始的分钟数，向上取整到下一个整分钟。在事件进行期间它显示 `0`，当没有事件或事件已结束时显示 **未知**，当任一源传感器不可用时显示 **不可用**。该辅助元素在任一源变化时以及每分钟开始时更新，不会向 Axle 请求数据。对于在精确事件时间的自动化，请将时间戳传感器与[时间触发器](/home-assistant/docs/automation/trigger/#time-trigger)一起使用。

{% details "创建一个距事件开始分钟数的辅助元素" %}

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 并选择 **创建辅助元素**。
2. 选择 **模板**，然后选择 **传感器**。
3. 输入 `Axle Energy minutes until event start` 作为 **名称**，输入 `min` 作为 **测量单位**。将 **设备类别** 和 **状态类别** 留空。
4. 将以下内容粘贴到 **状态** 中。如果您已重命名 Axle 传感器，请替换实体 ID。

{% example %}
template: |
  {% set start = as_timestamp(states('sensor.axle_energy_event_start'), none) %}
  {% set end = as_timestamp(states('sensor.axle_energy_event_end'), none) %}
  {% set current = as_timestamp(now()) %}
  {% if start is not none and end is not none and end > current %}
    {{ [0, ((start - current) / 60) | round(0, 'ceil') | int] | max }}
  {% else %}
    {{ none }}
  {% endif %}
{% endexample %}

5. 展开 **附加选项**，并将以下内容粘贴到 **可用性** 中，使用相同的实体 ID。

{% example %}
template: |
  {{ not is_state('sensor.axle_energy_event_start', 'unavailable')
     and not is_state('sensor.axle_energy_event_end', 'unavailable') }}
{% endexample %}

6. 选择 **提交**。然后您可以将该辅助元素添加到您的仪表盘。

{% enddetails %}

### 事件剩余的分钟数

要查看进行中的事件还剩多少时间，您可以从现有的 **Event start**（事件开始）和 **Event end**（事件结束）传感器创建一个可选的[模板辅助元素](/home-assistant/integrations/template/#creating-a-template-helper-from-the-user-interface)。该辅助元素独立于 Axle Energy 集成创建的实体。

在事件进行期间，它显示剩余的分钟数，向上取整到下一个整分钟。在事件开始之前或结束之后它显示 `0`，当任一时间戳缺失或无效时显示 **未知**，当任一源传感器不可用时显示 **不可用**。该辅助元素在任一源变化时以及每分钟开始时更新，不会向 Axle 请求数据。对于在精确事件时间的自动化，请将时间戳传感器与[时间触发器](/home-assistant/docs/automation/trigger/#time-trigger)一起使用。

{% details "创建一个剩余分钟数的辅助元素" %}

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %} 并选择 **创建辅助元素**。
2. 选择 **模板**，然后选择 **传感器**。
3. 输入 `Axle Energy minutes remaining` 作为 **名称**，输入 `min` 作为 **测量单位**。将 **设备类别** 和 **状态类别** 留空。
4. 将以下内容粘贴到 **状态** 中。如果您已重命名 Axle 传感器，请替换实体 ID。

{% example %}
template: |
  {% set start = as_timestamp(states('sensor.axle_energy_event_start'), none) %}
  {% set end = as_timestamp(states('sensor.axle_energy_event_end'), none) %}
  {% set current = as_timestamp(now()) %}
  {% if start is not none and end is not none and end > start %}
    {% if start <= current < end %}
      {{ ((end - current) / 60) | round(0, 'ceil') | int }}
    {% else %}
      {{ 0 }}
    {% endif %}
  {% else %}
    {{ none }}
  {% endif %}
{% endexample %}

5. 展开 **附加选项**，并将以下内容粘贴到 **可用性** 中，使用相同的实体 ID。

{% example %}
template: |
  {{ not is_state('sensor.axle_energy_event_start', 'unavailable')
     and not is_state('sensor.axle_energy_event_end', 'unavailable') }}
{% endexample %}

6. 选择 **提交**。然后您可以将该辅助元素添加到您的仪表盘。

{% enddetails %}

## 数据更新

该集成每 10 分钟{% term polling "polling 轮询" %}一次 Axle。所有实体使用同一次更新。已发布计划和 **Participation**（参与）状态的更改会在下一次成功更新后显示。如果 Axle 未提供您账户的参与状态，**Participation**（参与）会显示未知状态。

**Event in progress**（事件进行中）会在计划的开始和结束时间发生变化，无需等待下一次更新或再次向 Axle 发出请求。它使用收到的最新计划，因此已更改或已取消的事件会在下一次成功更新后反映出来。

当 Axle 返回空计划或您的账户已退出时，**Event in progress**（事件进行中）处于关闭状态，三个事件详情传感器显示未知状态。如果由于临时连接或服务错误导致请求失败，所有实体会变为不可用，并在成功更新后恢复。身份验证失败会停止轮询；请按照[身份验证失败](#authentication-fails)中的步骤替换令牌。

## 已知限制

- 每个条目使用自己的 Axle API 密钥。您可以使用不同的密钥添加另一个数据源。
- 该集成读取您账户的参与状态和事件计划。它是只读的，不会控制您的电池或逆变器，也不会更改您的 Axle 参与模式。
- **Events**（事件）日历使用当前或下一个已公布的事件，不会保留以往事件的历史记录。
- 不提供倒计时实体。
- 事件信息依赖于 Axle 的云服务，可能会在更新之间发生变化。

## 故障排除

### 身份验证失败

检查您是否从 Axle 账户的 **Home Assistant** 部分复制了完整的令牌。在 **API key** 中仅输入令牌，不要带有 `Bearer ` 前缀。

如果 Axle 拒绝现有数据源的令牌，Home Assistant 会显示一条通知，要求您重新进行身份验证。在该通知上选择 **重新配置**。身份验证流程会打开，**API key** 字段为空白。在输入令牌之前，请打开 [Axle 账户的 **Home Assistant** 部分](https://vpp.axle.energy/app/account/home-assistant)。如果 **Generate Token**（生成令牌）可用，请选择它，然后复制令牌。输入不带 `Bearer ` 前缀的有效令牌，然后选择 **提交**。

如果 Axle 仍然拒绝您账户的令牌，请联系 [Axle 支持](https://help.axle.energy/)。您也可以联系支持人员，获取撤销现有令牌的指导。

### 传感器不可用

检查您的互联网连接以及您是否可以访问您的 Axle 账户。该集成会自动重试连接失败。如果身份验证失败，请按照上述令牌替换步骤操作。如果问题仍然存在，请检查 {% my logs title="**设置** > **系统** > **日志**" %} 中是否有 Axle 错误。

### 传感器显示未知状态

**Participation**（参与）上的未知状态表示上一次成功的 Axle 响应未包含 `opted_out` 标志。它并不表示是否安排了事件。空计划是有效的：**Event in progress**（事件进行中）处于关闭状态，而 **Event type**（事件类型）、**Event start**（事件开始）和 **Event end**（事件结束）为未知。

### 下载诊断信息

如果您报告问题，请从 Axle Energy 集成[下载诊断信息](/home-assistant/integrations/diagnostics/)。该文件包含最新保存的事件数据、报告的退出标志，以及上一次更新是否成功。其中不包含您的 API 密钥。下载诊断信息不会向 Axle 请求另一次更新。在共享之前请先查看该文件。

## 移除集成

{% include integrations/remove_device_service.md %}

移除集成不会关闭您的 Axle 账户，也不会更改您的参与模式。
