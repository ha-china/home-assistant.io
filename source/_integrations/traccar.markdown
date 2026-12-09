---
description: 关于如何使用 Traccar GPS 追踪器在 Home Assistant 中追踪设备的说明。
ha_release: 0.83
ha_domain: traccar
---

`Traccar` 使用 GPS 进行追踪，支持超过 1500 种不同类型的设备。您可以通过 `webhook` 在智能手机上使用 [Traccar Client](https://www.traccar.org/client/) 应用。

{% tip %}
正在寻找如何与 Traccar Server 通信的文档？请参阅 [Traccar Server](/home-assistant/integrations/traccar_server/) 集成文档。
{% endtip %}

要配置 Traccar Client，您必须在配置界面的集成面板中进行设置。这将为您提供在移动设备配置期间使用的 webhook URL。此 URL 需要在 Traccar 应用中设置。

{% include integrations/config_flow.md %}
