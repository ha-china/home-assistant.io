---
description: 将 Edimax 开关集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: edimax
related:
  - docs: /docs/configuration/
    title: 配置文件
---

这个 **Edimax** {% term integration %} 允许您控制 [Edimax](https://www.edimax.com/edimax/merchandise/merchandise_list/data/edimax/global/home_automation_smart_plug/) 开关的状态。

要在您的安装中使用 Edimax 开关，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: edimax
    host: 192.168.1.32
```

{% configuration %}
host:
  description: "您的 Edimax 开关的 IP 地址，例如：`192.168.1.32`。"
  required: true
  type: string
username:
  description: 您的 Edimax 开关的用户名。
  required: false
  default: admin
  type: string
password:
  description: 您的 Edimax 开关的密码。
  required: false
  default: 1234
  type: string
name:
  description: 显示此开关时使用的名称。
  required: false
  default: Edimax Smart Plug
  type: string
{% endconfiguration %}
