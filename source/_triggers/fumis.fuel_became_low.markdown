---
title: "燃料不足"
trigger: fumis.fuel_became_low
domain: fumis
description: "当一台或多台 Fumis 木质颗粒炉报告燃料即将耗尽时触发。"
related_triggers:
  - numeric_state
---

当 [Fumis](/home-assistant/integrations/fumis/) 木质颗粒炉报告其燃料即将耗尽时，**燃料不足**触发器就会触发。炉子会发出燃料不足警报（A001），此触发器会将这一时刻传递给你的自动化。

使用**燃料不足**可以在手机上收到通知、将木质颗粒加入购物清单，或提醒家中所有人在火熄灭前给料仓加料。它适用于所有会发出燃料不足警报的炉子，包括没有燃料液位传感器的炉子。

{% include triggers/ui_header.md %}

要在自动化中使用**燃料不足**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 搜索**燃料不足**并选择它。
5. 在**炉子**下，选择一台或多台你的炉子。
6. 选择**保存**。

### UI 中的选项

{% options_ui %}
Stoves:
  description: 要监控的 Fumis 炉子。每台报告燃料不足的炉子都会触发该触发器。
  required: true
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `fumis.fuel_became_low`。一个基本示例如下：

{% example %}
trigger: |
  trigger: fumis.fuel_became_low
  options:
    device_id: 0123456789abcdef0123456789abcdef
{% endexample %}

当该设备 ID 对应的炉子报告燃料即将耗尽时，此触发器会立即触发。在自动化编辑器中创建自动化时，它会自动为你填入炉子的设备 ID。

### YAML 中的选项

这些选项放在 `options` 之下。

{% options_yaml %}
device_id:
  description: 要监控的 Fumis 炉子的一个或多个设备 ID。
  required: true
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 此触发器使用与你炉子的**警报**传感器相同的燃料不足警报，因此不需要燃料液位传感器。
- 你的炉子一次只显示一个警报，因此其他警报（例如炉门未关）可能会掩盖燃料不足警报。此触发器已考虑这一点。它在燃料变少时触发一次，而在燃料仍然不足期间其他警报出现又消失时不会再次触发。
- 在集成重新加载、更新失败或炉子报告无法识别的警报之后，第一个有效更新会建立新的基准。如果该更新已经报告燃料不足，触发器不会触发。
- Home Assistant 每 30 秒检查一次你的炉子，因此在炉子发出警报后，触发器最多可能需要 30 秒才会触发。
- 如果你想自己选择时机，并且你的炉子有燃料液位传感器，请改用**燃料液位**传感器上的[数值状态](/home-assistant/triggers/numeric_state/)触发器。

### 触发器变量

除了[所有触发器都包含的数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)之外，此触发器还包含以下数据：

- `trigger.device_id`：报告燃料不足的炉子的设备 ID。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：木质颗粒不足时收到通知

永远不要意外耗尽木质颗粒。当你的炉子报告燃料即将耗尽时，此自动化会向你的手机发送通知，以便你在火熄灭前给料仓加料。

- **触发器**：燃料不足
  - **炉子**：客厅炉子
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "燃料不足通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the pellet stove runs low on fuel"
  triggers:
    - trigger: fumis.fuel_became_low
      options:
        device_id: 0123456789abcdef0123456789abcdef
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Pellet stove"
        message: >
          The stove reports its fuel is running low. Time to refill the
          hopper.
{% endexample %}

{% enddetails %}

### 自动化：将木质颗粒加入购物清单

当炉子报告燃料即将耗尽时，可能也是时候购买一批新的木质颗粒了。此自动化会将它们加入你的购物清单，这样下次去商店时就不会忘记。

- **触发器**：燃料不足
  - **炉子**：客厅炉子
- **动作**：添加待办列表项
  - **目标**：Shopping list（`todo.shopping_list`）
  - **项目**：木质颗粒

{% details "将木质颗粒加入购物清单的 YAML 示例" %}

{% example %}
automation: |
  alias: "Add pellets to the shopping list when the stove runs low"
  triggers:
    - trigger: fumis.fuel_became_low
      options:
        device_id: 0123456789abcdef0123456789abcdef
  actions:
    - action: todo.add_item
      target:
        entity_id: todo.shopping_list
      data:
        item: "Pellets"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
