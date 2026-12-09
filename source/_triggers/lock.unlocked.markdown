---
title: "锁已解锁"
trigger: lock.unlocked
domain: lock
description: "当一个或多个锁解锁时触发。"
related_triggers:
  - lock.locked
---

**锁已解锁**（Lock unlocked）触发器可帮助您在锁达到解锁状态时做出反应。当您希望 Home Assistant 欢迎某人回家、记录进门事件，或在门不再上锁后调整安防设备时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 选择您要监控的对象。在 **按目标**（By target）下（参见[目标](#targets)），选择您的锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **锁已解锁**。
6. 在 **触发条件**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**（Each）、**第一个**（First）或 **全部**（All），以控制当目标为多个锁时触发器的行为。
7. 在 **至少持续**（For at least）下，设置锁必须保持解锁多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个锁时，控制触发器何时触发。选择 **每个**（Each）表示每次任一目标锁解锁时触发，**第一个**（First）表示仅在第一个目标锁解锁时触发，或 **全部**（All）表示仅在所有目标锁都解锁后触发。
  required: false
For at least:
  description: 锁必须保持解锁多长时间后触发器才触发。设置为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lock.unlocked`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lock.unlocked
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 变为解锁状态时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个锁时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    锁必须保持解锁多长时间后触发器才触发。接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在锁从已知状态变为解锁状态时触发。如果锁从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 如果您想忽略非常短暂的解锁事件，请使用 **至少持续**（For at least）。
- 要在门重新上锁时做出反应，请使用[锁已上锁](/home-assistant/triggers/lock.locked/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：前门解锁时打开走廊灯

如果您经常满手东西回家，灯已经亮着会很有帮助。此自动化在前门解锁时打开走廊灯。

- **触发器**：锁已解锁
- **目标**：前门锁
- **触发条件**：每个（Each）
- **至少持续**：00:00:00
- **动作**：打开灯

{% details "打开走廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the hallway light when the front door unlocks"
  triggers:
    - trigger: lock.unlocked
      target:
        entity_id: lock.front_door
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：任一储藏室门锁解锁时发送消息

如果多个储藏区域使用智能锁，您可能希望在其中一个解锁时快速获得记录。此自动化在任一目标储藏室锁解锁时发送手机通知。

- **触发器**：锁已解锁
  - **目标**：储藏室锁（按标签）
  - **触发条件**：每个（Each）
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "储藏室锁通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when a storage lock unlocks"
  triggers:
    - trigger: lock.unlocked
      target:
        label_id: storage_locks
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Storage door unlocked"
        message: "One of the storage door locks has been unlocked."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
