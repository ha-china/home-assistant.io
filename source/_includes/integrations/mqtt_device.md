device:
  description: "有关此 {{ include.item | default: 'entity' }} 所属设备的信息，用于将其关联到[设备注册表](https://contributors.home-assistant.io/core/integrations/device-registry/)。{% unless include.unique_id == false %} 仅在设置了 [`unique_id`](#unique_id) 时有效。{% endunless %} 有关设备选项以及如何为每种配置方法进行设置，请参见 [MQTT 设备配置](/home-assistant/integrations/mqtt/#mqtt-device-configuration)。"
  required: {% if include.required %}true{% else %}false{% endif %}
  type: map
