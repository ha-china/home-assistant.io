---
description: 将阀门集成到 Home Assistant 的说明。
ha_release: 2024.1
ha_domain: valve
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

Home Assistant 中的**阀门（Valve）**实体提供了一个控制阀门的接口，例如水阀、燃气阀或气阀。

{% include integrations/building_block_integration.md %}

## 阀门状态

阀门{% term entity %}可以具有以下状态。每一项都显示了你在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果你编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **打开**（`open`）：阀门已打开。报告位置的阀门在任何大于 0 的位置都视为打开。
- **正在打开**（`opening`）：阀门正在打开的过程中。
- **已关闭**（`closed`）：阀门已完全关闭。
- **正在关闭**（`closing`）：阀门正在关闭的过程中。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 设备类别

设备类别告诉 Home Assistant 阀门中流经的是什么介质，例如水或燃气。Home Assistant 使用设备类别来选择图标。

提供阀门的集成会设置设备类别。

### 自动化和模板中的设备类别

- 自动化：设备类别不会改变阀门在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `gas`。例如，你可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的阀门是通用阀门，显示与水阀相同的图标。

每一项都显示了你在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。

- {% icon "mdi:valve-open" %} **水**（`water`）：控制系统中水流流经的阀门。
- {% icon "mdi:meter-gas" %} **燃气**（`gas`）：控制系统中燃气流经的阀门。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}
