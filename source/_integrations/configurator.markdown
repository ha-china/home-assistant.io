---
description: 关于如何将 configurator 集成到你的集成中的说明。
ha_release: 0.7
ha_domain: configurator
---

{% caution %}
此集成面向开发者。
{% endcaution %}

**Configurator** {% term integration %} 允许集成向用户请求信息。它目前以最小可行产品的形式实现：

- 它支持向用户显示文本、图像和按钮。
- 输入字段可以定义描述以及可选的类型。
- 当按钮被按下时，它会触发回调。

[演示](https://demo.home-assistant.io/) 中的 Hue 集成和 Plex 都是使用 configurator 实现的。有关简单示例，请参见[演示集成的源代码](https://github.com/home-assistant/home-assistant/tree/dev/homeassistant/components/demo)。

有关如何使用 configurator 集成的更多详细信息，请参见[源代码](https://github.com/home-assistant/home-assistant/tree/dev/homeassistant/components/configurator)。
