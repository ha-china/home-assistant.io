## 在 YAML 中使用此触发器

如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 [YAML 中的自动化](/home-assistant/docs/automation/yaml/)。
{%- assign top_level_triggers = "lg_netcast.turn_on,samsungtv.turn_on,webostv.turn_on,zwave_js.event,zwave_js.value_updated" | split: "," -%}
{%- if page.trigger contains "." -%}
{%- unless top_level_triggers contains page.trigger %}

在 YAML 中，将此触发器特有的设置放在 `options` 下。如果触发器使用了 `target`，请将其与 `id`、`alias`、`enabled` 和 `variables` 等常规设置一起保留在顶层，紧邻 `trigger`。
{%- endunless -%}
{%- endif %}

{%- assign trigger_domain = page.trigger | split: "." | first -%}
{%- case page.trigger -%}
  {%- when "device" -%}{%- assign trigger_data_anchor = "device-triggers" -%}
  {%- when "event" -%}{%- assign trigger_data_anchor = "event-triggers" -%}
  {%- when "geo_location" -%}{%- assign trigger_data_anchor = "geolocation-triggers" -%}
  {%- when "homeassistant" -%}{%- assign trigger_data_anchor = "home-assistant-triggers" -%}
  {%- when "mqtt" -%}{%- assign trigger_data_anchor = "mqtt-triggers" -%}
  {%- when "numeric_state" -%}{%- assign trigger_data_anchor = "numeric-state-triggers" -%}
  {%- when "state" -%}{%- assign trigger_data_anchor = "state-triggers" -%}
  {%- when "tag" -%}{%- assign trigger_data_anchor = "tag-triggers" -%}
  {%- when "time" -%}{%- assign trigger_data_anchor = "time-triggers" -%}
  {%- when "time_pattern" -%}{%- assign trigger_data_anchor = "time-pattern-triggers" -%}
  {%- else -%}
    {%- if trigger_domain == "calendar" -%}
      {%- assign trigger_data_anchor = "calendar-triggers" -%}
    {%- else -%}
      {%- assign trigger_data_anchor = "trigger-properties" -%}
    {%- endif -%}
{%- endcase %}

当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#{{ trigger_data_anchor }})。
