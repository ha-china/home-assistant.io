---
title: "设置电池截止值"
action: sofar.set_battery_cutoffs
domain: sofar
description: "设置电池停止放电和充电的电量水平，与 SofarCloud 应用中相同。"
related_actions:
  - sofar.set_passive_mode_power
  - sofar.set_feed_in_limit
  - sofar.set_active_power_limit
---

使用此动作设置您的 Sofar 逆变器停止给电池放电的电量水平（在电网正常时和电网停电期间），以及停止充电的电量水平。这些截止值与 SofarCloud 应用电池参数页面上的截止值相同，范围也相同。仅适用于带电池储能的三相混合逆变器，不支持铅酸电池。

逆变器会存储每次更改，因此请将此动作用于偶尔更改的设置，例如在暴风雨来临前保留更大的备用电量，而不要用于经常运行的自动化中。

只有具有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中设置电池截止值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sofar: Set battery cut-offs**。
6. 选择 **Inverter**，并输入 **On-grid discharge cut-off state of charge**、**Off-grid discharge cut-off state of charge** 和 **Off-grid discharge recovery state of charge**。可选输入 **Charge cut-off state of charge**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Inverter:
  description: 要发送到的 Sofar 逆变器。
  required: true
On-grid discharge cut-off state of charge:
  description: 电网正常时电池停止放电的电量水平，范围为 10 到 100%。不能低于离网放电截止值。
  required: true
Off-grid discharge cut-off state of charge:
  description: 电网停电期间电池停止放电的电量水平，范围为 10 到 30%。
  required: true
Off-grid discharge recovery state of charge:
  description: 电池在再次离网放电前需要充回的电量水平，最高 100%。必须比离网放电截止值至少高 5%。
  required: true
Charge cut-off state of charge:
  description: 电池停止充电的电量水平，范围为 60 到 100%。留空则保持不变。并非所有逆变器都支持。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sofar.set_battery_cutoffs`。一个基本示例如下：

{% example %}
action: |
  action: sofar.set_battery_cutoffs
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    on_grid_discharge_cutoff_soc: 20
    off_grid_discharge_cutoff_soc: 10
    off_grid_recovery_soc: 20
{% endexample %}

这使电池在电网正常时可放电至 20%，在电网停电期间可放电至 10%。离网截止后，电池会充回 20% 再进行离网放电。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要发送到的 Sofar 逆变器。
  required: true
  type: string
on_grid_discharge_cutoff_soc:
  description: >
    电网正常时电池停止放电的电量水平，范围为 10 到 100%。不能低于离网放电截止值。
  required: true
  type: integer
off_grid_discharge_cutoff_soc:
  description: >
    电网停电期间电池停止放电的电量水平，范围为 10 到 30%。
  required: true
  type: integer
off_grid_recovery_soc:
  description: >
    电池在再次离网放电前需要充回的电量水平，最高 100%。必须比离网放电截止值至少高 5%。
  required: true
  type: integer
charge_cutoff_soc:
  description: >
    电池停止充电的电量水平，范围为 60 到 100%。留空则保持不变。并非所有逆变器都支持。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 此动作仅适用于带电池储能的三相混合逆变器。不支持铅酸电池，包括 AGM、胶体和富液式电池。在其他逆变器或电池上，此动作会报错失败，而不是静默地不执行任何操作。
- 如果在不支持该功能的逆变器上设置了 **Charge cut-off state of charge**，此动作会报错失败，且不会更改任何内容。
- 如果您设置的所有截止值已经是这些值，则不会向逆变器写入任何内容。
- 要查看逆变器上当前存储的截止值，请启用电池配置传感器，例如 **On-grid discharge cut-off state of charge**。它们默认处于禁用状态。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在暴风雨来临前保留更大的备用电量

暴风雨可能使电网停电数小时，而到晚上已被家庭用电消耗的电池将无法支撑整个房屋。此自动化会响应您创建并在预报有暴风雨时打开的 `input_boolean` 辅助元素，并将并网截止值提高到 50%，从而为停电保留一半的电池电量。当该辅助元素关闭时，可以使用第二个自动化，或使用另一个触发器的同一自动化将其恢复。

- **Trigger**: State changed
  - **Entity**: Storm warning helper
  - **To**: On
- **Action**: Set battery cut-offs
  - **Inverter**: 您的 Sofar 逆变器
  - **On-grid discharge cut-off state of charge**: `50`
  - **Off-grid discharge cut-off state of charge**: `10`
  - **Off-grid discharge recovery state of charge**: `20`

{% details "YAML example for keeping a storm reserve" %}

{% example %}
automation: |
  alias: "Keep a Sofar battery reserve ahead of a storm"
  triggers:
    - trigger: state
      entity_id: input_boolean.storm_warning
      to: "on"
  actions:
    - action: sofar.set_battery_cutoffs
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        on_grid_discharge_cutoff_soc: 50
        off_grid_discharge_cutoff_soc: 10
        off_grid_recovery_soc: 20
{% endexample %}

{% enddetails %}

### Script: change one cut-off from a dashboard

The action needs all the discharge cut-offs in every call. This script lets you change only the values you want, for example only the charge cut-off, and keeps the others as they are: each field you leave empty falls back to the current value of the matching battery configuration sensor. When you open the script from a dashboard, it shows its fields as a form with a **Run** button.

Before you start, enable the battery configuration sensors that the script reads. They're disabled by default:

- **On-grid discharge cut-off state of charge**
- **Off-grid discharge cut-off state of charge**
- **Off-grid discharge recovery state of charge**
- **Charge cut-off state of charge**, if your inverter supports the charge cut-off

To add the script:

1. Go to {% my scripts title="**Settings** > **Automations & scenes** > **Scripts**" %}.
2. Select **Create script**, then select **Create new script**.
3. Select the three dots menu {% icon "mdi:dots-vertical" %}, then select **Edit in YAML**.
4. Paste the YAML example below.
5. Replace the `config_entry_id` and the entity IDs with your own.
   - If your inverter doesn't support the charge cut-off, remove the `charge` field and the `charge_cutoff_soc` entry with its template.
6. Select **Save**.

If you leave a field empty while its sensor is unavailable, the script stops with a template error saying that `int` got invalid input, and the action isn't called, so nothing is written.

The values you keep still count toward the action's rules: the on-grid discharge cut-off can't be below the off-grid one, and the off-grid recovery must be at least 5% above the off-grid cut-off. If a single change breaks one of these, for example raising the off-grid cut-off to 30% while the recovery stays at 20%, the action fails with an error and nothing is written. Fill in both fields in that case.

Like the action, the script only runs for users with administrator rights.

{% details "YAML example for changing one cut-off" %}

{% example %}
script: |
  alias: "Sofar battery cut-offs"
  fields:
    on_grid:
      name: "On-grid discharge cut-off"
      selector:
        number:
          min: 10
          max: 100
          unit_of_measurement: "%"
    off_grid:
      name: "Off-grid discharge cut-off"
      selector:
        number:
          min: 10
          max: 30
          unit_of_measurement: "%"
    recovery:
      name: "Off-grid discharge recovery"
      selector:
        number:
          min: 15
          max: 100
          unit_of_measurement: "%"
    charge:
      name: "Charge cut-off"
      selector:
        number:
          min: 60
          max: 100
          unit_of_measurement: "%"
  sequence:
    - action: sofar.set_battery_cutoffs
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        on_grid_discharge_cutoff_soc: >
          {% set current = states(
            'sensor.sofar_on_grid_discharge_cut_off_state_of_charge') %}
          {{ on_grid | default(current) | int }}
        off_grid_discharge_cutoff_soc: >
          {% set current = states(
            'sensor.sofar_off_grid_discharge_cut_off_state_of_charge') %}
          {{ off_grid | default(current) | int }}
        off_grid_recovery_soc: >
          {% set current = states(
            'sensor.sofar_off_grid_discharge_recovery_state_of_charge') %}
          {{ recovery | default(current) | int }}
        charge_cutoff_soc: >
          {% set current = states(
            'sensor.sofar_charge_cut_off_state_of_charge') %}
          {{ charge | default(current) | int }}
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
