---
description: 将 Innovation in Motion Slide 窗帘集成到 Home Assistant 的说明。
ha_release: 0.99
ha_domain: slide
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Slide** {% term integration %} 允许您使用[官方 API](https://documenter.getpostman.com/view/6223391/S1Lu2pSf?version=latest) 将您的 [slide.store](https://slide.store/) 设备集成到 Home Assistant 中。

### 配置

要在您的安装中使用 Slide {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
slide:
  username: YOUR_SLIDE_APP_USERNAME
  password: YOUR_SLIDE_APP_PASSWORD
```

{% configuration %}
username:
  description: 登录 Slide App 所需的用户名。
  required: true
  type: string
password:
  description: 登录 Slide App 所需的密码。
  required: true
  type: string
scan_interval:
  description: "两次更新之间的最小时间间隔。"
  required: false
  default: 30 seconds
  type: integer
invert_position:
  description: 反转位置百分比。
  required: false
  default: false
  type: boolean
{% endconfiguration %}
