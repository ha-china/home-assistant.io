{% capture name %}{{ include.name | default: page.title }}{% endcapture %}
{% capture url %}{{ include.url }}{% endcapture %}

{% for type in page.works_with %}
  {% case type %}
    {% when "zwave" %}{% assign formatted_type = "Z-Wave" %}
    {% when "zigbee" %}{% assign formatted_type = "Zigbee" %}
    {% when "matter" %}{% assign formatted_type = "Matter" %}
    {% else %}{% assign formatted_type = type | capitalize %}
  {% endcase %}
  {% if forloop.first %}
    {% assign formatted_types = formatted_type %}
  {% elsif forloop.last %}
    {% assign formatted_types = formatted_types | append: " and " | append: formatted_type %}
  {% else %}
    {% assign formatted_types = formatted_types | append: ", " | append: formatted_type %}
  {% endif %}
{% endfor %}

{% if url and url != "" %}[{{ name }}]({{ url }}){% else %}{{ name }}{% endif %} 是 Works with Home Assistant 合作伙伴计划的成员，其 {{ formatted_types }} 产品均属该计划。{{ name }} 致力于确保其产品保持最新状态，并可在 Home Assistant 中随时使用。

{% if page.works_with contains "zwave" %}
  {{ name }} Z-Wave 设备在本地运行，可与 Home Assistant 中的 Z-Wave 集成无缝集成（需要 Z-Wave 棒）。由于所有连接均在本地进行，状态更新和设备控制都会在 Home Assistant 中即时完成。

  {% my add_zwave_device badge domain=page.ha_domain %}

  [了解有关 Home Assistant 中 Z-Wave 的更多信息。](/home-assistant/integrations/zwave_js/)

{% endif %}

{% if page.works_with contains "zigbee" %}
  {{ name }} Zigbee 设备在本地运行，可与 Home Assistant 中的 Zigbee 集成无缝集成（需要 Zigbee 棒）。由于所有连接均在本地进行，状态更新和设备控制都会在 Home Assistant 中即时完成。

  {% my add_zigbee_device badge brand=page.ha_domain %}

  [了解有关 Home Assistant 中 Zigbee 的更多信息。](/home-assistant/integrations/zha/)

{% endif %}

{% if page.works_with contains "matter" %}
  {{ name }} Matter 设备在本地运行，可与 Home Assistant 中的 Matter 集成无缝集成。由于所有连接均在本地进行，状态更新和设备控制都会在 Home Assistant 中即时完成。

  {% my add_matter_device badge domain=page.ha_domain %}

  [了解有关 Home Assistant 中 Matter 的更多信息。](/home-assistant/integrations/matter/)
{% endif %}
