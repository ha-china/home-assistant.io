---
description: 将 REST 命令集成到 Home Assistant 的说明。
ha_release: 0.36
ha_domain: rest_command
---

此{% term integration %}可以将常规 REST 命令作为动作（action）公开。动作可以从[脚本]或[自动化]中调用。

[script]: /integrations/script/
[automation]: /getting-started/automation/

要使用此{% term integration %}，请将以下几行添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
rest_command:
  example_request:
    url: "http://example.com/"
```

{% configuration %}
service_name:
  description: 用于公开动作的名称。例如，在上面的示例中，它将是 'rest_command.example_request'。
  required: true
  type: map
  keys:
    url:
      description: 发送请求的 URL（支持模板）。
      required: true
      type: template
    method:
      description: 要使用的 HTTP 方法（get、patch、post、put 或 delete）。
      required: false
      default: get
      type: string
    headers:
      description: 请求的标头。
      required: false
      type: map
    payload:
      description: 随请求发送的字符串/模板。
      required: false
      type: template
    authentication:
      description: HTTP 身份验证类型。可以是 `basic` 或 `digest`。
      required: false
      type: string
      default: basic
    username:
      description: 用于 HTTP 身份验证的用户名。
      required: false
      type: string
    password:
      description: 用于 HTTP 身份验证的密码。
      required: false
      type: string
    timeout:
      description: 请求的超时时间（秒）。
      required: false
      type: string
      default: 10
    content_type:
      description: 请求的内容类型。
      required: false
      type: string
    verify_ssl:
      description: 验证端点的 SSL 证书。
      required: false
      type: boolean
      default: true
    insecure_cipher:
      description: 允许请求使用不安全的加密算法。这对于不支持现代加密算法的旧服务器/设备很有用。
      required: false
      type: boolean
      default: false
    skip_url_encoding:
      description: 跳过内部 URL 规范化，否则会对 _host_ 部分应用 [IDNA](https://docs.aiohttp.org/en/stable/glossary.html#term-IDNA) 编码，并对 _path_ 和 _query_ 部分应用[重新引用](https://docs.aiohttp.org/en/stable/glossary.html#term-requoting)。
      required: false
      type: boolean
      default: false
{% endconfiguration %}

{% include integrations/actions.md %}

## 示例

### 使用 PUT 方法和表单数据编码负载的基本示例

此示例实现了 2 个 REST 命令，为 iTunes 集成缺失的随机播放功能添加动作。

```yaml
rest_command:
  shuffle_on: 
    url: "http://YOUR_ITUNES-API_SERVER_IP:8181/shuffle"
    method: put
    content_type: "application/x-www-form-urlencoded"
    payload: "mode=songs"
  shuffle_off: 
    url: "http://YOUR_ITUNES-API_SERVER_IP:8181/shuffle"
    method: put
    content_type: "application/x-www-form-urlencoded"
    payload: "mode=off"
```

### 使用摘要（digest）身份验证

此示例展示了如何在 REST 命令中使用摘要（digest）身份验证：

```yaml
rest_command:
  secured_command:
    url: "http://example.com/api/secure-endpoint"
    method: post
    authentication: digest
    username: "your_username"
    password: "your_password"
    payload: '{"data": "example"}'
    content_type: "application/json"
```

### 在自动化中使用 REST 命令响应

REST 命令以字典形式提供动作响应，其中包含 `status`（包含 HTTP 响应代码）、`content`（包含作为文本或 JSON 的响应主体）以及 `headers`（包含响应标头）。
此响应可以在自动化中通过 [`response_variable`](/home-assistant/docs/automation/action/#action-response-data) 访问。

以下示例展示了如何在自动化中使用 REST 命令响应。在此例中，检查 [Traefik API](https://doc.traefik.io/traefik/operations/api/) 是否有错误。

```yaml
# Create a ToDo notification based on file contents
automation:
  - alias: "Check API response"
    triggers:
      - ...
    actions:
      - action: rest_command.traefik_get_rawdata
        response_variable: traefik_response
      - if: "{{ traefik_response['status'] == 200 }}"
        then:
          - alias: "Parse data"
            variables:
              routers: "{{ traefik_response['content']['routers'] }}"
              router_errors: >
                {%- for router in routers -%}
                  {%- if 'error' in routers[router] -%}
                    {{router}}: {{ routers[router]['error'] }}
                  {% endif -%}
                {%- endfor -%}
              got_errors: "{{ router_errors|length > 0 }}"
          - if: "{{ got_errors }}"
            then:
              - action: notify.send_message
                target:
                  entity_id: notify.my_device
                data:
                  title: "Traefik errors"
                  message: "{{ router_errors }}"
        else:
          - action: notify.send_message
            target:
              entity_id: notify.my_device
            data:
              title: "Could not reach Traefik"
              message: "HTTP code: {{ traefik_response['returncode'] }}"

rest_command:
  traefik_get_rawdata:
    url: http://127.0.0.1:8080/api/rawdata
    method: GET
```

### 使用模板根据实体更改负载

这些命令可以是动态的，使用模板插入其他实体的值。动作支持使用变量配合模板进行操作。

此示例使用[模板](/home-assistant/docs/templating/)实现动态参数。

```yaml
# Example configuration.yaml entry
rest_command:
  my_request:
    url: https://slack.com/api/users.profile.set
    method: POST
    headers:
      authorization: !secret rest_headers_secret
      accept: "application/json, text/html"
      user-agent: 'Mozilla/5.0 {{ useragent }}'
    payload: '{"profile":{"status_text": "{{ status }}","status_emoji": "{{ emoji }}"}}'
    content_type:  'application/json; charset=utf-8'
    verify_ssl: true
```

### 如何测试您的新 REST 命令

在侧边栏的[工具](/home-assistant/docs/tools/dev-tools/)中调用新动作，并传入一些 `data`，例如：

```json
{
  "status":"My Status Goes Here",
  "emoji":":plex:"
}
```

### 在自动化中将 REST 命令用作动作

```yaml
automation:
- alias: "Arrive at Work"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: device_tracker.my_device
      options:
        zone: zone.work
  actions:
    - action: rest_command.my_request
      data:
        status: "At Work"
        emoji: ":calendar:"
```
