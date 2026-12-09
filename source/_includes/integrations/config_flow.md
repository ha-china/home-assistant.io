{% capture name %}{{ include.name | default: page.title }}{% endcapture %}
{% capture domain %}{{ include.domain | default: page.ha_domain }}{% endcapture %}

## 配置

要将 {{ name }} {% unless page.ha_integration_type == 'hardware' or page.ha_integration_type == 'virtual' %}{{ page.ha_integration_type | default: "integration" }}{% else %}集成{% endunless %} 添加到您的 Home Assistant 实例，请使用此 My 按钮：

{% my config_flow_start badge domain=domain %}

{% if include.discovery or page.ha_dhcp or page.ha_homekit or page.ha_ssdp or page.ha_zeroconf or page.ha_mqtt %}
{{ name }} 可以被 Home Assistant 自动发现。如果发现了一个实例，
它将显示为 **已发现**。然后您就可以立即进行设置。
{% endif %}

{% details "Manual configuration steps" icon="mdi:cursor-hand" %}
{% if include.discovery or page.ha_dhcp or page.ha_homekit or page.ha_ssdp or page.ha_zeroconf or page.ha_mqtt %}
如果没有被自动发现，别担心！您可以设置一个
手动集成条目：
{% else %}
如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：
{% endif %}

- 浏览到您的 Home Assistant 实例。
- 转到 {% my integrations icon title="Settings > Devices & services" %}。
{% if page.ha_integration_type == 'helper' %}
- 在屏幕顶部，选择标签页：{% my helpers %}。
- 在右下角，选择
  {% my config_flow_start icon domain=domain title="Create helper" %} 按钮。
{% else %}
- 在右下角，选择
  {% my config_flow_start icon domain=domain %} 按钮。
{% endif %}
- Search for **{{ name }}** and select it.
- Follow the instructions on screen to complete the setup.

{% enddetails %}
