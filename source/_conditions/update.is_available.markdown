---
title: "有可用更新"
condition: update.is_available
domain: update
description: "测试是否有一个或多个更新可用。"
related_conditions:
  - update.is_not_available
---

当目标更新实体（entity）中有一个或多个当前有可用更新时，**有可用更新**条件通过。当自动化应仅在设备或服务仍有待安装的更新时才继续运行时，可以使用此条件。

此条件适用于定时维护自动化、提醒，以及安装更新前想要运行的检查。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**有可用更新**。
5. 选择要检查的对象。在**按目标**下（参见[目标](#targets)），选择要检查的更新实体，或分配给它们的标签。
   如果选择的是设备、区域或楼层，则不会包含被标记为配置或诊断实体的更新实体。设备固件更新通常就是这种情况。详情请参阅
   [不属于目标的实体](/home-assistant/docs/automation/targets/#entities-that-are-not-part-of-a-target)。
6. 在**条件通过条件**下（参见
   [行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
7. 在**至少持续**下，输入更新必须保持可用多长时间后条件才通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个更新实体时，控制结果的组合方式。选择**任意**表示只要至少一个目标更新可用即通过，或选择**全部**表示只有所有目标更新都可用时才通过。默认为**任意**。
For at least:
  description: 更新必须保持可用多长时间后条件才通过。默认为 `00:00:00`。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `update.is_available`。一个基本示例如下：

{% example %}
condition: |
  condition: update.is_available
  target:
    entity_id: update.office_router_firmware
{% endexample %}

当 `update.office_router_firmware` 当前可用时，此条件通过。

### YAML 中的选项

YAML 有时会为更复杂的使用场景提供 UI 中没有的额外选项。

{% options_yaml %}
behavior:
  description: >
    当目标为多个更新实体时，控制结果的组合方式。
    接受 `any` 或 `all`。
  required: false
  type: string
  default: any
for:
  description: >
    更新必须保持可用多长时间后条件才通过。
    使用 `HH:MM:SS` 格式，例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 谨记

- 此条件检查状态为 `on` 的更新实体，这表示有可用更新。
{% include conditions/unavailable_targets.md entities="update entities" %}
- 如果使用 `for`，每个匹配的更新必须在您设置的整个时间内保持可用。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果更新仍然可用，则在晚上安装更新

如果您希望在更安静的时间安装更新，此自动化会在每天晚上检查更新是否仍然可用，并开始安装。

- **触发器**：时间：21:00
- **条件**：有可用更新
  - **目标**：办公室路由器更新
- **动作**：安装更新

{% details "在晚上安装更新的 YAML 示例" %}

{% example %}
automation: |
  alias: "Install an update during the evening if it is still available"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: update.is_available
      target:
        entity_id: update.office_router_firmware
  actions:
    - action: update.install
      target:
        entity_id: update.office_router_firmware
{% endexample %}

{% enddetails %}

### 自动化：每天早上提醒自己有待处理的更新

如果您想要一个简单的每日提醒，此自动化会在每天早上检查您的媒体播放器是否仍有可用更新，如果有则发送消息。

- **触发器**：时间：08:00
- **条件**：有可用更新
  - **目标**：客厅媒体播放器更新
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "提醒您有待处理更新的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me every morning about a pending update"
  triggers:
    - trigger: time
      at: "08:00:00"
  conditions:
    - condition: update.is_available
      target:
        entity_id: update.living_room_media_player_firmware
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Update still available"
        message: >
          The living room media player still has an update waiting.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
