---
description: 关于如何在 Home Assistant 中设置和使用吸尘器的说明。
ha_release: 0.51
ha_domain: vacuum
---

**吸尘器**（Vacuum）{% term integration %} 让您能够在 Home Assistant 中控制家用清洁机器人。

{% include integrations/building_block_integration.md %}

## 吸尘器状态

吸尘器 {% term entity %} 可以处于以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，以及 Home Assistant 存储该状态时使用的状态值。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **清扫中**（`cleaning`）：吸尘器正在清扫。
- **已停靠**（`docked`）：吸尘器当前已停靠在充电座上。假定“已停靠”也可能意味着正在充电。
- **错误**（`error`）：吸尘器处于错误状态。
- **空闲**（`idle`）：吸尘器未暂停、未停靠，也没有任何错误。
- **已暂停**（`paused`）：吸尘器之前在清扫，但被暂停且未返回充电座。
- **正在返回充电座**（`returning`）：吸尘器正在返回充电座，但尚未停靠。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 创建自动化以让吸尘器清扫特定区域

当您的吸尘器支持区域清扫时，您可以在 Home Assistant 中创建一个自动化，让吸尘器前往清扫特定区域。例如，您可以设置一个自动化，让吸尘器每天下午 2 点清扫客厅。

创建这样的自动化包括两个步骤：

1. [将吸尘器区域映射到 Home Assistant 区域](#mapping-your-vacuum-areas-to-home-assistant-areas)。这是一次性的设置步骤，用于将吸尘器应用中定义的区域与 Home Assistant 中定义的区域关联起来。
2. [让吸尘器前往清扫特定区域](#sending-your-vacuum-to-clean-specific-areas)。在这一步中，您将创建自动化，根据特定触发器让吸尘器清扫特定区域。

### 将吸尘器区域映射到 Home Assistant 区域

在让吸尘器前往清扫特定区域之前，您需要将吸尘器的区域映射到 Home Assistant 中的区域。

1. 前往 {% my entities title="**设置** > **设备与服务** > **实体**" %}。
2. 选择您的吸尘器实体。
3. 在实体设置中，选择齿轮图标 {% icon "mdi:cog-outline" %}。
4. 选择 **将吸尘器分区映射到区域**。
   - 结果：在对话框中，您应该会看到左侧列出了吸尘器区域，右侧列出了 Home Assistant 区域。
   - 如果您没有看到 **将吸尘器分区映射到区域** 选项，说明您的吸尘器不支持区域清扫。您无法在此吸尘器上使用 `vacuum.clean_area` 动作。
   - 故障排除：如果左侧没有列出任何区域，请确保已在吸尘器的应用中正确设置区域。您可能需要在应用中重新保存或确认这些区域。
5. 在 **将吸尘器分区映射到区域** 对话框中，为吸尘器报告的每个区域选择对应的 Home Assistant 区域。
6. 选择 **保存**。

### 让吸尘器前往清扫特定区域

完成区域映射后，您可以使用 `vacuum.clean_area` 动作让吸尘器前往清扫特定区域。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 选择 **创建自动化**。
3. 设置您的触发器。例如，您可以使用时间触发器，让吸尘器每天下午 2 点进行清扫。
4. 在 **然后执行** 部分，选择 **添加动作**，然后从列表中选择 **使用吸尘器清扫区域** 动作。
5. 在 **目标** 下，选择您的吸尘器实体。
6. 在 **区域** 下，选择要清扫的区域。您可以选择多个区域。
7. 为您的自动化命名，然后选择 **保存**。
8. 通过选择 **运行动作** 来测试您的自动化。您的吸尘器应该会开始清扫指定的区域。

{% include integrations/triggers_conditions_actions.md %}

## 吸尘器自动化示例

将吸尘器的触发器、条件和动作结合使用，把自动化创意变成适合您家庭的可靠日常流程。
从一个小的痛点入手，然后决定由哪个吸尘器信号启动流程、哪个条件保证安全，以及哪个动作完成工作。

{% include docs/paste_yaml_tip.md %}

### 自动化：会议期间暂停清扫

当吸尘器在预定的会议期间开始清扫时，自动将其暂停，以保持通话安静，然后给自己发送提醒，稍后恢复清扫任务。

- **触发器**：办公室吸尘器的 `vacuum.started_cleaning`。
- **条件**：日历或忙碌[传感器](/home-assistant/integrations/binary_sensor/)报告会议正在进行中，并且 `vacuum.is_cleaning` 确认机器人仍在运行。
- **动作**：使用 `vacuum.pause` 停止清扫，随后发送一条移动通知，说明吸尘器暂停的原因。

{% details "会议期间暂停清扫的 YAML 示例" %}

```yaml
automation:
  alias: "Mute vacuum during meetings"
  triggers:
    - trigger: vacuum.started_cleaning
      target:
        entity_id: vacuum.office
  conditions:
    - condition: state
      entity_id: binary_sensor.meeting_in_progress
      state: "on"
    - condition: vacuum.is_cleaning
      target:
        entity_id: vacuum.office
  actions:
    - action: vacuum.pause
      target:
        entity_id: vacuum.office
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The office vacuum paused because a meeting started. Resume it when the call ends."
```

{% enddetails %}
