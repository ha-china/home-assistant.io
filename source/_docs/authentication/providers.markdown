---
title: "身份验证提供程序"
description: "关于配置不同身份验证提供程序的指南。"
related:
  - docs: /docs/configuration/
    title: configuration.yaml 文件
---

身份验证提供程序（authentication provider）是 Home Assistant 在你登录时用于验证身份的方法。它决定了你_如何_证明自己是谁：通过输入用户名和密码、通过从受信任的网络连接，或通过使用外部命令。

Home Assistant 自带一个默认启用的内置身份验证提供程序。大多数人从不需要更改此设置。只有当你想使用其他方法（例如在家庭网络中跳过登录提示）时，才需要手动配置 `auth_providers`。

## 配置身份验证提供程序

如果你想使用多个身份验证提供程序，或者想使用特定的提供程序，可以更改配置。

{% important %}
**因缺少身份验证提供程序而被锁在门外的风险**

在 `configuration.yaml` 中添加 `auth_providers` 会禁用所有未列出的提供程序。一个拼写错误或缺失的条目可能会阻止对 Home Assistant 的所有访问。无法通过 UI 恢复。你需要直接访问文件系统中的 `configuration.yaml` 才能修复它。

为避免因缺少身份验证提供程序而被锁在门外：

请始终在 `auth_providers` 列表中包含 `type: homeassistant` 作为后备。
{% endimportant %}

{% important %}
**因缺少身份验证提供程序而导致本地网络存在未经验证访问的风险**

仅使用 `trusted_networks` 而不使用 `type: homeassistant` 作为后备，意味着受信任网络上的任何人都可以通过选择用户名来登录，无需密码。

为避免因缺少身份验证提供程序而导致本地网络存在未经验证的访问：

请始终包含 `type: homeassistant` 作为后备身份验证提供程序。
{% endimportant %}

### 配置身份验证提供程序的步骤

1. 打开你的 {% term "`configuration.yaml`" %} 文件。
   - 有关如何访问和编辑配置文件的信息，请参阅[编辑 configuration.yaml](/home-assistant/docs/configuration/#editing-configurationyaml)。
2. 在 `homeassistant:` 下添加一个 `auth_providers` 块，并列出你想使用的每个身份验证提供程序。
   - 任何未列出的提供程序都将被禁用。
   - 请参阅[可用身份验证提供程序列表](#list-of-available-authentication-providers)。
3. 重要提示：为避免本地网络存在未经验证的访问，并保持基于密码的登录可用，请始终包含 `type: homeassistant`。
   - 示例：

      ```yaml
      homeassistant:
        auth_providers:
          - type: homeassistant
          - type: trusted_networks
            trusted_networks:
              - 192.168.0.0/24
      ```

4. 如果你正在将配置迁移到包（packages）中，请将 `auth_providers` 配置保留在 `configuration.yaml` 中。它不能被移动到包文件中。
5. 重启 Home Assistant 以应用更改。

<a id="available-auth-providers"></a>
## 可用身份验证提供程序列表

Home Assistant 有三个内置的身份验证提供程序：

- [Home Assistant](#home-assistant-authentication-provider)：默认提供程序，使用本地存储的用户名和密码。
- [受信任网络](#trusted-networks)：对来自指定 IP 地址的连接跳过登录提示。
- [命令行](#command-line)：将身份验证委托给外部 shell 命令。

### Home Assistant 身份验证提供程序

这是默认的身份验证提供程序。创建的第一个用户被指定为_所有者_，可以创建其他用户。

用户详细信息存储在 `[your config]/.storage` 目录中。所有密码都以加盐哈希的方式存储，即使攻击者能够访问该文件，也几乎不可能破解出密码。

用户可以由所有者在 Home Assistant 中管理。选择 {% my users title="**Settings** > **People**" %} 并打开 **Users** 标签页。

以下是 Home Assistant 身份验证提供程序在 {% term "`configuration.yaml`" %} 中的条目：

```yaml
homeassistant:
  auth_providers:
    - type: homeassistant
```

如果你在 {% term "`configuration.yaml`" %} 文件中没有指定任何 `auth_providers` 部分，则此提供程序将被自动设置。

### 受信任网络

受信任网络身份验证提供程序定义了一个无需身份验证的 IP 地址范围（也称为“白名单”）。例如，你可以将本地网络加入白名单，这样当你从家中访问 Home Assistant 时就不会被要求输入密码。

当你从这些网络之一登录时，系统会询问你要使用哪个用户帐户，而无需输入密码。

{% note %}
如果你使用此身份验证提供程序，[多因素身份验证模块](/home-assistant/docs/authentication/multi-factor-auth/)将不会参与登录过程。
{% endnote %}

{% important %}
你不能信任任何在 [trusted_proxies](/home-assistant/integrations/http/#reverse-proxies) 中使用的网络。`trusted_networks` 身份验证将失败并显示消息：Your computer is not allowed
{% endimportant %}

以下是在 {% term "`configuration.yaml`" %} 中设置受信任网络的示例：

```yaml
homeassistant:
  auth_providers:
    - type: trusted_networks
      trusted_networks:
        - 192.168.0.0/24
        - fd00::/8
```

{% configuration %}
trusted_networks:
  description: 你想加入白名单的 IP 地址或 IP 网络列表。它同时接受 IPv4 和 IPv6 的 IP 地址或网络
  required: true
  type: list
trusted_users:
  description: 你还可以指定当用户从某个特定 IP 地址或网络访问登录页面时，可以选择哪些用户。
  required: false
  type: map
  keys:
    USER_ID:
      description: 在此 IP 地址或网络上可供选择的用户 ID 列表。
      required: false
      type: [list, string]
allow_bypass_login:
  description: 如果只有一个用户可供选择，你可以绕过登录页面。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

#### 受信任用户示例

```yaml
homeassistant:
  auth_providers:
    - type: trusted_networks
      trusted_networks:
        - 192.168.0.0/24
        - 192.168.10.0/24
        - fd00::/8
      trusted_users:
        192.168.0.1: user1_id
        192.168.0.0/24:
          - user1_id
          - user2_id
        "fd00::/8":
          - user1_id
          - group: system-users
```

首先要注意，对于 `trusted_users` 配置，你需要使用 `user id`。

1. 要查找用户 ID，请在浏览器中确保你的 Home Assistant URL 以 `config/users/` 结尾。
   - 例如：`homeassistant:8123/config/users`。
2. 从列表中选择该用户，并复制其 ID。
   - 例如：`acbbff56461748718f3650fb914b88c9`。
3. `trusted_users` 配置不会验证用户是否存在，因此请确保你输入了正确的用户 ID。
4. 带有 IPv6 地址的受信任用户必须将 IPv6 地址放在引号中，如图所示。

在上面的示例中，如果用户尝试从 192.168.0.1 访问 Home Assistant，他们将只有一个用户可供选择。如果从 192.168.0.38（来自 192.168.0.0/24 网络）访问，则有两个用户可供选择。如果从 192.168.10.0/24 网络访问，他们可以从所有可用用户（非系统且处于活动状态的用户）中进行选择。

特别地，你可以使用 `group: GROUP_ID` 将某个 `user group` 中的所有用户指定为可供选择。组和用户可以混合搭配使用。

#### 跳过登录页面示例

此功能旨在让你找回用户系统实现之前的部分体验。如果你从受信任网络访问、`allow_bypass_login` 已开启，并且登录表单中只有一个可用用户可供选择，你可以直接跳转到主页面。

如果你允许绕过登录，那么你的 cookie 将不会被存储，并且每次在 Home Assistant 中刷新页面时都会创建一个新的登录。这是因为绕过登录不会为你提供保存登录的选项。

```yaml
# assuming you have only one non-system user
homeassistant:
  auth_providers:
    - type: trusted_networks
      trusted_networks:
        - 192.168.0.0/24
        - 127.0.0.1
        - ::1
      allow_bypass_login: true
    - type: homeassistant
```

假设你在引导过程中只创建了所有者，并且没有创建任何其他用户，此配置让你可以从内部网络（192.168.0.0/24）或 localhost（127.0.0.1）直接访问 Home Assistant 主页面。如果遇到登录中止错误，你可以在从网络外部访问 Home Assistant 实例时使用 Home Assistant 身份验证提供程序登录。

{% note %}
如果你启用了 `allow_bypass_login` 并且只有一个可用用户，Home Assistant 会自动让该用户从受信任网络登录。登录屏幕不会显示，因此在这些绕过条件成立时，你无法选择 Home Assistant 身份验证提供程序。
{% endnote %}

{% note %}
`auth_providers` 的顺序至关重要，因为身份验证提供程序是从上到下评估的。
要按预期启用跳过登录，`trusted_networks` 提供程序必须列在 `homeassistant` 提供程序之前。如果 `type: homeassistant` 被配置在最前面，Home Assistant 将立即显示登录页面，即使客户端位于受信任网络上，跳过登录的逻辑也永远不会被执行。
{% endnote %}

### 命令行

命令行身份验证提供程序执行一个可配置的 shell 命令来执行用户身份验证。两个环境变量 `username` 和 `password` 会被传递给该命令。当命令成功退出（退出代码为 0）时，访问将被授予。

此提供程序可用于将 Home Assistant 与任意外部身份验证服务集成，从明文数据库到 LDAP 再到 RADIUS。

以下是一个配置示例：

```yaml
homeassistant:
  auth_providers:
    - type: command_line
      command: /absolute/path/to/command
      # Optionally, define a list of arguments to pass to the command.
      #args: ["--first", "--second"]
      # Uncomment to enable parsing of meta variables (see below).
      #meta: true
```

当在身份验证提供程序的配置中设置了 `meta: true` 时，你的命令可以向标准输出写入一些变量，以便为在 Home Assistant 中创建的用户帐户填充额外数据。这些变量必须以以下形式打印：

```txt
name = John Doe
group = system-users
local_only = true
```

前导和尾随空格以及以 `#` 开头的行都会被忽略。支持以下变量。未来可能会添加更多变量。

- `name`：要在用户个人资料中显示的用户真实姓名。
- `group`：用户组，管理员使用值 `system-admin`（这是默认值），普通用户使用 `system-users`。
- `local_only`：如果你将此值设置为 `true`，则该用户只能从本地网络登录。如果你未定义此变量，则该用户可以从任何地方登录。

Stderr 完全不会被读取，而是直接传递给 Home Assistant 进程的 stderr，因此你可以用它来输出状态消息等。

{% note %}
在将用户名传递给配置的命令之前，任何前导和尾随空格都会被去除。例如，“ hello  ”将被改写为“hello”。
{% endnote %}

{% note %}
目前，元变量仅在特定用户首次进行身份验证时被采用。在后续对同一用户进行身份验证时，将重用之前创建的带有旧值的用户对象。
{% endnote %}
