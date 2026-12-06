---
description: 在 Home Assistant 中集成世界时钟（Worldclock）的说明。
ha_release: pre 0.7
ha_domain: worldclock
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**世界时钟**（Worldclock）{% term integration %}仅用于显示其他时区的当前时间。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Timezone:
  description: 从列表中选择一个有效的时区。
Name:
  description: 传感器的名称，例如城市名。
Time format:
  description: 时间格式，默认为 "%H:%M"，表示小时和分钟。
{% endconfiguration_basic %}

有关有效的时区，请查看 [Wikipedia 概览](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)中的 **TZ** 列。
