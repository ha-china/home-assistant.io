---
description: 在 Home Assistant 中集成 EBox 数据使用量的说明。
ha_release: 0.39
ha_domain: ebox
related:
  - docs: /docs/configuration/
    title: 配置文件
---

将您的 [EBox](https://client.ebox.ca/) 账户信息集成到 Home Assistant 中。

## 配置

要在您的安装中使用 EBox 传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ebox
    username: MYUSERNAME
    password: MYPASSWORD
    monitored_variables:
     - before_offpeak_download
     - before_offpeak_upload
     - before_offpeak_total
```

{% configuration %}
username:
  description: 您的 EBox 用户名。
  required: true
  type: string
password:
  description: 您的 EBox 密码。
  required: true
  type: string
name:
  description: 传感器的名称。
  required: false
  default: EBox
  type: string
monitored_variables:
  description: 要监控的变量。
  required: true
  type: list
  keys:
    before_offpeak_download:
      description: 非高峰时段前的下载量
    before_offpeak_upload:
      description: 非高峰时段前的上传量
    before_offpeak_total:
      description: 非高峰时段前的总用量
    offpeak_download:
      description: 非高峰时段下载量
    offpeak_upload:
      description: 非高峰时段上传量
    offpeak_total:
      description: 非高峰时段总用量
    download:
      description: 下载量
    upload:
      description: 上传量
    total:
      description: 总用量
    balance:
      description: 账户余额
    limit:
      description: 用量限制
    usage:
      description: 用量百分比
{% endconfiguration %}
