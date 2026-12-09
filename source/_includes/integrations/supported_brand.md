{% capture name %}{{ include.name | default: page.title }}{% endcapture %}

Home Assistant 对 {{ name }} 设备的支持由
[{{ page.ha_supporting_integration }}](/home-assistant/integrations/{{ page.ha_supporting_domain }})
集成提供。

{{ name }} 设备要么是贴牌设备，要么是共享相同通信协议的设备，因此可以通过
[{{ page.ha_supporting_integration }}](/home-assistant/integrations/{{ page.ha_supporting_domain }})
集成来使用它们。

{% include integrations/config_flow.md domain=page.ha_supporting_domain %}

## 使用信息

有关如何在 Home Assistant 中使用 {{ name }} 的更多文档，请参阅
[{{ page.ha_supporting_integration }} 集成文档页面](/home-assistant/integrations/{{ page.ha_supporting_domain }})。
