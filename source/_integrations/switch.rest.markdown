---
title: "RESTful 开关"
description: "如何将 REST 开关集成到 Home Assistant 的说明。"
ha_release: 0.7.6
ha_iot_class: Local Polling
ha_domain: rest
---

**RESTful 开关**（RESTful Switch）{% term integration %}允许您控制支持 [RESTful API](https://en.wikipedia.org/wiki/Representational_state_transfer) 的指定端点。该开关可以通过 GET 获取状态，并通过 POST 在指定的 REST 资源上设置状态。

## 配置

要启用此开关，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
```

{% configuration %}
resource:
  description: 用于控制 REST 开关的资源或端点。
  required: true
  type: string
state_resource:
  description: "报告状态的资源或端点（如果与 `resource` 不同）。由 `is_on_template` 使用。默认为 `resource`。"
  required: false
  type: string
method:
  description: "请求的方法。支持 `post`、`put` 或 `patch`。"
  required: false
  type: string
  default: post
name:
  description: REST 开关的名称。
  required: false
  type: template
  default: REST Switch
icon:
  description: 为实体的图标定义一个模板。
  required: false
  type: template
picture:
  description: 为实体的实体图片定义一个模板。
  required: false
  type: template
availability:
  description: 定义实体状态是否可用的模板。
  required: false
  type: template
device_class:
  description: 设置[设备类别](/home-assistant/integrations/switch/#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
timeout:
  description: 请求的超时时间。
  required: false
  type: integer
  default: 10
body_on:
  description: "命令开关开启的 POST 请求主体。此值可以是[模板](/home-assistant/docs/templating/)。"
  required: false
  type: string
  default: "ON"
body_off:
  description: "命令开关关闭的 POST 请求主体。此值也可以是[模板](/home-assistant/docs/templating/)。"
  required: false
  type: string
  default: "OFF"
is_on_template:
  description: "一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)，用于根据对资源 URL 的 GET 请求返回的值确定开关的状态。此模板的计算结果应为布尔值（True 或 False）。如果该值是有效的 JSON，它将在模板中作为变量 `value_json` 提供。默认值等同于 `'{% raw %}{{ value_json == body_on }}{% endraw %}'`。这意味着默认情况下，当且仅当 GET 请求的响应匹配时，开关的状态才为开启。"
  required: false
  type: string
username:
  description: 访问 REST 端点的用户名。
  required: false
  type: string
password:
  description: 访问 REST 端点的密码。
  required: false
  type: string
headers:
  description: 请求的标头。
  required: false
  type: [list, template]
params:
  description: 请求的查询参数。
  required: false
  type: [list, template]
verify_ssl:
  description: 验证端点的 SSL 证书。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保 URL 与您的端点或资源完全匹配。
{% endimportant %}

{% include integrations/using_templates.md %}

## 示例

### 使用模板值的开关

此示例展示了一个使用[模板](/home-assistant/docs/templating/)让 Home Assistant 确定其状态的开关。在此示例中，REST 端点返回此 JSON 响应，其中 true 表示开关已开启。

```json
{"is_active": "true"}
```

```yaml
switch:
  - platform: rest
    resource: http://IP_ADDRESS/led_endpoint
    body_on: '{"active": "true"}'
    body_off: '{"active": "false"}'
    is_on_template: "{{ value_json.is_active }}"
    headers:
      Content-Type: application/json
      X-Custom-Header: '{{ states("input_text.the_custom_header") }}'
    verify_ssl: true
```

`body_on` 和 `body_off` 也可以依赖于系统的状态。例如，要在无线温控器上启用远程温度传感器跟踪，必须发送远程温度传感器的当前值。这可以通过使用模板 `{% raw %}'{"rem_temp":{{states('sensor.bedroom_temp')}}}'{% endraw %}` 来实现。
