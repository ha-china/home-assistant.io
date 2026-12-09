MQTT {{ include.item }} 可以通过以下方式设置：
{% if include.subentry %}
- 通过在 UI 中[将 MQTT 设备添加为子条目](/home-assistant/integrations/mqtt/#configuration-via-subentries)。
{%- endif %}
- 通过[设备发现](/home-assistant/integrations/mqtt/#device-discovery-payload)，作为在设备的发现有效载荷中包含 `"platform": "{{ include.platform }}"`(`p`)的组件。
- 通过[单个组件发现](/home-assistant/integrations/mqtt/#single-component-discovery-payload)，在发现主题 `<discovery_prefix>/{{ include.platform }}/[<node_id>/]<object_id>/config` 上。
{%- unless include.yaml == false %}
- [在 YAML 中手动配置](/home-assistant/integrations/mqtt/#manual-configured-mqtt-items)，将配置添加到您的 {% term "`configuration.yaml`" %} 文件中，如下例所示。
{%- endunless %}

以下配置变量适用于发现{% unless include.yaml == false %}和 YAML{% endunless %}。设备信息的设置方式取决于配置方法。请参阅 [MQTT 设备配置](/home-assistant/integrations/mqtt/#mqtt-device-configuration)。
{%- unless include.yaml == false %}

{% include integrations/restart_ha_after_config_inclusion.md %}
{%- endunless %}
