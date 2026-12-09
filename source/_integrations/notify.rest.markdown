---
title: "RESTful 通知"
description: "有关如何向 Home Assistant 添加 RESTful 通知的说明。"
ha_release: 0.13
ha_domain: rest
---

**RESTful 通知**{% term integration %}集成允许您将 [RESTful](https://en.wikipedia.org/wiki/Representational_state_transfer) 通知从 Home Assistant 发送给另一方。

要在您的安装中启用 REST 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: rest
    resource: http://IP_ADDRESS/ENDPOINT
```

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
resource:
  description: 接收该值的资源或端点。
  required: true
  type: string
method:
  description: 请求的方法。有效选项为 `GET`、`POST` 或 `POST_JSON`。
  required: false
  default: GET
  type: string
verify_ssl:
  description: 验证端点的 SSL 证书。
  required: false
  type: boolean
  default: true
authentication:
  description:  HTTP 身份验证的类型。`basic` 或 `digest`。
  required: false
  default: basic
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
  type: string
message_param_name:
  description: 消息的参数名称。
  required: false
  default: message
  type: string
title_param_name:
  description: 标题的参数名称。
  required: false
  type: string
target_param_name:
  description: 目标的参数名称。
  required: false
  type: string
data:
  description: 要发送到资源的额外参数字典。
  required: false
  type: string
data:
  description: 要发送到资源的额外参数模板字典。
  required: false
  type: template
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

{% include integrations/using_templates.md %}
