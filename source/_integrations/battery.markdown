---
description: 此集成提供电池自动化触发器和条件。
ha_release: 2026.4
ha_domain: battery
---

此 {% term integration %} 为具有电池和电池充电设备类别的二进制传感器，以及具有电池设备类别的传感器和数字（number）实体提供自动化触发器和条件。此集成没有配置选项。

要概览电池 {% term entities %} 的状态，请打开 {% my maintenance title="**维护** 仪表盘" %}。此仪表盘可让您快速查看哪些电池需要更换。

您还可以使用下面的触发器和条件来设置响应电池状态变化的自动化。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}
