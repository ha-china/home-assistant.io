---
description: 控制和监控您的 ToGrill 兼容 BBQ 温度计。
ha_release: '2025.9'
ha_domain: togrill
---

**ToGrill** {% term integration %} 集成允许您连接 ToGrill 兼容的蓝牙烧烤温度计。

{% tip %}

将设备连接到 Home Assistant 的推荐方式是使用 [ESPHome 蓝牙代理](https://esphome.io/projects/?type=bluetooth)，因为它们能提供最佳体验。

{% endtip %}

{% include integrations/config_flow.md %}

Home Assistant 将显示可用设备的地址列表，您只需选择要添加的那一个。重复此过程即可添加多个设备。

{% note %}
当 Home Assistant 集成处于活动状态时，它将独占控制该设备，并阻止其他控制器（如标准智能手机应用程序）的访问。
{% endnote %}

## 已知可正常工作的设备

许多不同厂商都提供 ToGrill 兼容设备。目前仅测试了其中一部分。以下是已知可正常工作的设备。其他被检测到的设备可能正常工作，也可能无法按预期工作。

| 设备                             | 型号   |
|----------------------------------|--------|
| Rubicson - BBQ 探针温度计        | Pro-05 |
| MostEssential - BBQ 温度计       | AT-02  |

## 事件

**事件（Event）**：探针上最近触发的警报或事件。预期会出现以下事件类型：

- `ambient_cool_down` - 环境温度已恢复正常。
- `ambient_low_temp` - 环境温度过低。
- `ambient_over_heat` - 环境温度过高。
- `device_high_temp` - 内部温度过高。
- `device_low_power` - 电量不足。
- `ignition_failure` - 点火失败。
- `probe_above_maximum` - 温度超出允许范围的上限。
- `probe_acknowledge` - 温度探针警报已被用户确认。
- `probe_alarm` - 温度已达到设定的目标温度。
- `probe_below_minimum` - 温度低于允许范围的下限。
- `probe_disconnected` - 探针已从设备断开连接。
- `probe_timer_alarm` - 定时器警报已触发（注意：某些设备会改为触发 `probe_alarm`）。

## 传感器

**温度（Temperature）**：指定温度探针的当前温度。
**电池（Battery）**：设备的当前电池电量。

## 选择（Select）

**烧烤类型（Grill type）**：当前正在测量的肉类。
**口味（Taste）**：完成时想要的口味。

## 数字（Number）

**目标温度（Target temperature）**：指定温度探针的目标温度。将值设置为 0 可禁用目标警报。
**最低温度（Minimum temperature）**：烧烤探针允许达到的最低温度。将值设置为 0 可禁用目标警报。
**最高温度（Maximum temperature）**：烧烤探针允许达到的最高温度。将值设置为 0 可禁用目标警报。
**定时器（Timer）**：指定探针的倒计时定时器，单位为分钟。当倒计时归零时，设备会发出警报。将值设置为 0 可停止定时器。
**警报间隔（Alarm interval）**：连续两次警报之间的间隔时间（分钟）。

{% tip %}

**目标温度**与**最低温度** / **最高温度**是互斥的，在同一探针上设置其中一个时会禁用另一个设置。

{% endtip %}

## 按钮（Button）

**静音警报（Silence alarm）**：确认当前活动的警报，使设备的蜂鸣器在温度警报和定时器警报时静音。警报目标本身不会被更改。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
