---
title: "唤醒摄像头"
action: ezviz.wake_device
domain: ezviz
description: "将处于睡眠模式的 EZVIZ 摄像头唤醒。"
---

使用此动作唤醒处于睡眠模式的 EZVIZ 摄像头。这对于电池供电的摄像头尤其有用，因为它们会进入睡眠以节省电量，在能够进行视频流传输或响应之前需要先被唤醒。

{% include actions/ui_header.md %}

要从自动化或脚本中唤醒摄像头：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的区域、楼层、设备、标签或实体（entity）。
6. 在该目标显示的动作中，在 **EZVIZ** 下，选择 **Wake camera**。
7. 选择 **Save**。

### 界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ezviz.wake_device`。一个基本示例如下：

{% example %}
action: |
  action: ezviz.wake_device
  target:
    entity_id: camera.front_door
{% endexample %}

这会唤醒 `camera.front_door`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md domain="camera" %}

## 需要了解的信息

- 电池供电的摄像头在睡眠期间不会上报新数据。如果您需要最新的快照或视频流，请先将其唤醒。
- 摄像头会在一段时间无活动后自动返回睡眠模式，以延长电池续航。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在拍摄快照前唤醒摄像头

使用此自动化在拍摄快照前立即唤醒电池摄像头，以确保图像是最新的。

- **Trigger**: State changed
  - **Entity**: Doorbell sensor
  - **To**: On
- **Action**: EZVIZ: Wake camera
  - **Target**: Front door camera

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Wake the front door camera when the doorbell is pressed"
    triggers:
      - trigger: state
        entity_id: binary_sensor.doorbell
        to: "on"
    actions:
      - action: ezviz.wake_device
        target:
          entity_id: camera.front_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
