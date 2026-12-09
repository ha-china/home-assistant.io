---
title: "更新不可用"
condition: update.is_not_available
domain: update
description: "测试一个或多个更新是否不可用。"
related_conditions:
  - update.is_available
---

当目标更新实体（entity）中的一个或多个当前已是最新版本时，**更新不可用**条件通过。当自动化应仅在设备或服务没有待处理更新时才继续运行时，可使用此条件。

此条件适用于清理自动化、状态检查，以及只应在所有目标都已是最新版本后运行的例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 在搜索框中搜索并选择 **更新不可用**。
5. 选择要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择要检查的更新实体，或分配给它们的标签。
   如果选择的是设备、区域或楼层，则不会包含被标记为配置或诊断实体的更新实体。这在设备固件更新中很常见。详情请参阅
   [不属于目标的实体](/home-assistant/docs/automation/targets/#entities-that-are-not-part-of-a-target)。
6. 在 **条件通过条件** 下（参见
   [行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入更新必须保持最新版本多长时间后条件才通过。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个更新实体时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标更新已是最新版本即通过，或选择 **全部** 表示只有所有目标更新都已是最新版本时才通过。默认为 **任意**。
For at least:
  description: 更新必须保持最新版本多长时间后条件才通过。默认为 `00:00:00`。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `update.is_not_available`。一个基本示例如下：

{% example %}
condition: |
  condition: update.is_not_available
  target:
    entity_id: update.office_router_firmware
{% endexample %}

当 `update.office_router_firmware` 当前已是最新版本时，此条件通过。

### YAML 中的选项

YAML 有时会为更复杂的用例提供界面中不可用的额外选项。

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
    更新必须保持最新版本多长时间后条件才通过。使用 `HH:MM:SS` 格式，例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 谨记

- 此条件检查状态为 `off` 的更新实体，这意味着没有可用更新。
{% include conditions/unavailable_targets.md entities="update entities" %}
- 如果使用 `for`，每个匹配的更新都必须在您设置的完整时间内保持最新版本。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：更新安装完成后关闭提醒灯

如果您使用一盏灯作为待处理更新的提醒，此自动化会在更新不再可用时将其关闭。

- **触发器**：时间：21:30
- **条件**：更新不可用
  - **目标**：客房音箱更新
- **动作**：关闭灯

{% details "关闭更新提醒灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off a reminder light after the update has been installed"
  triggers:
    - trigger: time
      at: "21:30:00"
  conditions:
    - condition: update.is_not_available
      target:
        entity_id: update.guest_room_speaker_firmware
  actions:
    - action: light.turn_off
      target:
        entity_id: light.hallway_lamp
{% endexample %}

{% enddetails %}

### 自动化：仅在所有选定设备都已是最新版本后运行脚本

如果您为某个例程创建了脚本，且该脚本只应在更新完成后运行，此自动化可以等待直到每个目标更新实体都恢复为最新版本。**楼上更新** 标签分配给了更新实体本身。

- **触发器**：时间：22:00
- **条件**：更新不可用
  - **目标**：楼上更新标签
  - **条件通过条件**：全部
- **动作**：运行脚本

{% details "等待更新完成的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run a script only after all selected devices are up to date"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: update.is_not_available
      target:
        label_id: upstairs_updates
      options:
        behavior: all
  actions:
    - action: script.evening_shutdown
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
