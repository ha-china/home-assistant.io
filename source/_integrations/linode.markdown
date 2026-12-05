---
description: 在 Home Assistant 中设置 Linode 的说明。
ha_release: 0.57
ha_domain: linode
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Linode** {% term integration %} 集成允许您从 Home Assistant 访问您的 [Linode](https://linode.com) 系统的信息。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [开关](#switch)

## 设置

从您的 Linode 账户获取 oAuth2 访问令牌（Access Token）。

- <https://cloud.linode.com>
- 登录
- 选择 API Tokens
- 创建个人访问令牌（Personal Access Token），
- 分配范围（请选择所需的最小访问权限。）

## 配置

要将 Linode 集成到 Home Assistant，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下部分。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
linode:
  access_token: YOUR_ACCESS_TOKEN
```

{% configuration %}
  access_token:
    description: Linode 访问令牌。
    required: true
    type: string
{% endconfiguration %}

## 二进制传感器

`linode` 二进制传感器平台允许您监控您的 Linode 节点。

在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: linode
    nodes:
      - 'myvpsname'
```

{% configuration %}
nodes:
  description:  您想要控制的 VPS 列表。
  required: true
  type: string
{% endconfiguration %}

## 开关

`linode` 开关平台允许您开启和关闭您的 Linode 节点。

在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
switch:
  - platform: linode
    nodes:
      - 'myvpsname'
```

{% configuration linode %}
  nodes:
    description:  您想要控制的 VPS 列表。
    required: true
    type: string
{% endconfiguration %}
