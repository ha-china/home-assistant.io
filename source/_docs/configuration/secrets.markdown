---
title: "在 YAML 中存储密钥"
description: "通过将密码、API 密钥和其他敏感值存储在单独的 secrets.yaml 文件中，避免它们出现在 configuration.yaml 中。"
related:
  - docs: /docs/configuration/
    title: configuration.yaml 文件
  - docs: /docs/configuration/splitting_configuration/
    title: 拆分配置
  - docs: /docs/configuration/securing/
    title: 保护您的实例
---

{% term "`configuration.yaml`" %} 文件是一个纯文本文件，因此任何有权访问该文件的人都可以读取它。该文件包含密码和 API 令牌，如果您想分享您的配置，这些内容需要被遮蔽。

通过使用 `!secret`，您可以从配置文件中移除任何私密信息。这种分离还可以帮助您更轻松地管理密码和 API 密钥，因为它们都存储在一个地方，而不再分散在 {% term "`configuration.yaml`" %} 文件中，或者当您[拆分配置](/home-assistant/docs/configuration/splitting_configuration/)时，甚至不再分散在多个 {% term YAML %} 文件中。

## 使用 `secrets.yaml`

将私密信息移动到 `secrets.yaml` 的工作流程与[拆分配置](/home-assistant/docs/configuration/splitting_configuration/)非常相似。在您的 Home Assistant [配置目录](/home-assistant/docs/configuration/)中创建一个 `secrets.yaml` 文件。

{% term "`configuration.yaml`" %} 文件中密码和 API 密钥的条目通常如下例所示。

```yaml
rest:
  - authentication: basic
    username: "admin"
    password: "YOUR_PASSWORD"
    ...
```

这些条目需要替换为 `!secret` 和一个标识符。

```yaml
rest:
  - authentication: basic
    username: "admin"
    password: !secret rest_password
    ...
```

`secrets.yaml` 文件包含分配给该标识符的对应密码。

```yaml
rest_password: "YOUR_PASSWORD"
```

## 调试密钥

当您开始将配置拆分为多个文件时，您可能会在子文件夹中放置配置。密钥将按以下顺序解析：

- 首先查找与引用该密钥的 {% term YAML %} 文件位于同一文件夹中的 `secrets.yaml`，
- 然后，将在父文件夹中搜索包含该密钥的 `secrets.yaml` 文件，直到包含主 {% term "`configuration.yaml`" %} 的文件夹为止。

要查看密钥是从哪里加载的，您可以在 `secrets.yaml` 文件中添加一个选项。

通过在 `secrets.yaml` 中添加以下内容，将密钥的来源打印到 Home Assistant 日志中：

```yaml
logger: debug
```

这不会将密钥的实际值打印到日志中。

## 自动化和脚本中的密钥

Home Assistant UI 的自动化和脚本 YAML 编辑器不支持使用密钥。如果在 `automations.yaml` 或 `scripts.yaml` 中使用了 `!secret`，您将无法在 UI 中编辑或查看**任何** YAML 自动化或脚本。

不过，您可以将使用密钥的自动化或脚本拆分到单独的 yaml 文件中，如[拆分配置](/home-assistant/docs/configuration/splitting_configuration/#top-level-keys)中所述。这些文件在前端中将是只读的，并且您的其余自动化仍可以正常编辑。

`configuration.yaml` 示例：

```yaml
# The main automations editable in the UI
automation ui: !include automations.yaml

# These automations may contain secrets, and will be read-only in the UI
automation secret: !include automations-secret.yaml
```
{% caution %}
在自动化中使用的密钥，当管理员在 UI 中查看时（例如在 YAML 源码查看器和追踪查看器中），会暴露其密钥值。
{% endcaution %}
