---
title: "实体和域"
description: "实体是 Home Assistant 的基本构建单元：每个设备、传感器或服务都会显示为一个或多个实体，并按域（domain）分组，例如 light、switch 或 sensor。"
related:
  - docs: /docs/configuration/state_object/
    title: 状态对象、实体状态和属性
---

您的设备在 Home Assistant 中以实体的形式呈现。实体是 Home Assistant 中承载数据的基本构建单元。一个实体代表 Home Assistant 中的一个 {% term sensor %}、执行器或功能。实体用于监测物理属性或控制其他实体。实体通常是某个 {% term device %} 或 {% term service %} 的一部分。实体具有[状态](/home-assistant/docs/configuration/state_object/)和[状态属性](/home-assistant/docs/configuration/state_object/#attributes)。

您的所有实体都列在实体表中，位于 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 下。

<p class='img'><img src='/home-assistant/images/getting-started/entities.png' style='border: 0;box-shadow: none;' alt="Screenshot showing the Entities table">实体表的截图。每一行代表一个实体。</p>

## 域

Home Assistant 中的每个集成都有一个唯一的标识符：域（domain）。Home Assistant 中所有可用的实体和动作都由集成提供，因此都属于某个域。实体或动作的第一部分，即 `.` 之前的部分，表示它们所属的域。例如，`light.bed_light` 是 light 域中的一个实体，`bed_light` 是该实体的 ID。

域提供实体、服务以及其他集成可以使用的功能。例如，IKEA 和 Philips Hue 都使用 light 集成提供的功能。这就是为什么它们在 Home Assistant 中的外观、体验和行为是相似的。

域有不同的类型：集成域和实体域：

- 集成域主要为其自身提供功能：例如 Hue、Matter 或 Zigbee。
- 实体域本身并不使用其功能，而是为其他集成提供这些功能以供使用。

下面列出的集成被用作实体域。它们也被称为*构建块集成*（building block integrations）或*实体集成*（entity integrations）：

<ul>
{%- for integration in site.integrations %}

    {%- if integration.ha_integration_type == "entity" %}
        {%- assign name = integration.title -%}
        {%- assign target = integration.ha_domain | prepend: "/integrations/" -%}

        <li><a href="{{target}}">{{name}}</a></li>

    {%- endif -%}
{%- endfor %}

</ul>
