---
description: 将 Digital Ocean 集成到 Home Assistant 中的说明。
ha_release: '0.30'
ha_domain: digital_ocean
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Digital Ocean** {% term integration %} 集成允许您从 Home Assistant 访问您的 [Digital Ocean](https://www.digitalocean.com/) droplet 的信息。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](/home-assistant/integrations/digital_ocean/#binary-sensor)
- [开关](/home-assistant/integrations/digital_ocean/#switch)

## 设置

请从您的 [Digital Ocean 仪表盘](https://cloud.digitalocean.com/settings/api/tokens) 获取 API 密钥。

## 配置

要将您的 Digital Ocean droplet 与 Home Assistant 集成，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下部分。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
digital_ocean:
  access_token: YOUR_API_KEY
```

{% configuration %}
access_token:
  description: 您的 Digital Ocean API 访问令牌。
  required: true
  type: string
{% endconfiguration %}

## 二进制传感器

`digital_ocean` 二进制传感器平台允许您监控您的 Digital Ocean droplet。

### 配置

要使用您的 Digital Ocean droplet，您首先需要设置您的 [Digital Ocean hub](/home-assistant/integrations/digital_ocean/)，然后在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: digital_ocean
    droplets:
      - 'fedora-512mb-nyc3-01'
      - 'coreos-512mb-nyc3-01'
```

{% configuration %}
droplets:
  description: 您想要监控的 droplet 列表。
  required: true
  type: list
{% endconfiguration %}

## 开关

`digital_ocean` 开关平台允许您控制（启动/停止）您的 Digital Ocean droplet。

### 配置

要使用您的 Digital Ocean droplet，您首先需要设置您的 [Digital Ocean hub](/home-assistant/integrations/digital_ocean/)，然后在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
switch:
  - platform: digital_ocean
    droplets:
      - 'fedora-512mb-nyc3-01'
      - 'coreos-512mb-nyc3-01'
```

{% configuration %}
droplets:
  description: 您想要控制的 droplet 列表。
  required: true
  type: list
{% endconfiguration %}
