---
title: "多因素认证"
description: "配置不同多因素认证模块的指南。"
---

多因素认证（Multi-factor Authentication，MFA）模块要求您在输入密码后再完成第二重验证。

密码可能通过多种方式被泄露，例如，如果密码过于简单就可能被猜到。MFA 通过要求以下两项提供了第二层防御：

- 您所知道的信息，例如用户名和密码，以及
- 您所拥有的东西，例如发送到您手机的一次性密码。

您可以将 MFA 与任何其他认证提供程序（authentication provider）一起使用。如果启用了多个 MFA 模块，您可以在登录时选择其中一个。

您可以在 {% my profile_security title="**用户资料** > **安全**" %} 页面为您的用户账户开启或关闭 MFA。更多信息，请参阅[管理账户访问](/home-assistant/docs/authentication/#managing-account-access)。

## 可用的 MFA 模块

### 基于时间的一次性密码 MFA 模块

[基于时间的一次性密码](https://en.wikipedia.org/wiki/Time-based_One-time_Password_algorithm)（TOTP）在现代认证系统中被广泛采用。

Home Assistant 会生成一个与您手机上的应用同步的密钥。大约每三十秒，手机应用会生成一个随机的六位数字。由于 Home Assistant 知道该密钥，因此它知道会生成哪个数字。如果您输入了正确的数字，即可登录。

#### 设置 TOTP

在您的 {% term "`configuration.yaml`" %} 中像这样启用 TOTP：

```yaml
homeassistant:
  auth_mfa_modules:
    - type: totp
```

如果在 `configuration.yaml` 中没有定义 `auth_mfa_modules` 配置部分，则会自动加载一个名为 **Authenticator app**（身份验证器应用）的 TOTP 模块。

您需要在手机上安装一个身份验证器应用。我们推荐 [Google Authenticator](https://support.google.com/accounts/answer/1066447) 或 [Authy](https://authy.com/)。两者都适用于 iOS 或 Android。

1. 重启 Home Assistant。
2. 前往您的 {% my profile_security title="**用户资料** > **安全**" %}。
3. 在**多因素认证模块**部分，选择**启用**，将会生成一个新的密钥。
4. 打开您手机上的应用并输入该密钥，可以通过扫描二维码，或手动输入二维码下方的密钥。

    <img src='/home-assistant/images/docs/authentication/mfa.png' alt='Screenshot of setting up multi-factor authentication' style='border: 0;box-shadow: none;'>

    {% caution %}
    请像对待密码一样保管好该密钥——切勿泄露给他人。
    {% endcaution %}

5. 您的手机应用现在将大约每三十秒生成一个不同的六位代码。将其中的一个输入到 Home Assistant 中二维码下方要求输入**代码**的位置。
   - 结果：Home Assistant 和您的手机应用现在已同步，您可以使用应用中显示的代码登录了。

#### 使用 TOTP

启用 TOTP 后，Home Assistant 会要求您提供手机应用中最新的代码，然后才能登录。

{% note %}
TOTP 是_基于时间_的，因此它依赖于 Home Assistant 的时钟准确。如果验证一直失败，请确保 Home Assistant 上的时钟是正确的。
{% endnote %}

### Notify 多因素认证模块

Notify MFA 模块使用 [notify 集成](/home-assistant/integrations/notify/)向您发送[基于 HMAC 的一次性密码](https://en.wikipedia.org/wiki/HMAC-based_One-time_Password_algorithm)。它通常发送到您的手机，但也可以发送到 `notify` 动作支持的任何目的地。您使用此密码登录。

#### 设置 MFA notify

在您的 {% term "`configuration.yaml`" %} 文件中像这样添加 Notify MFA：

```yaml
homeassistant:
  auth_mfa_modules:
    - type: notify
      include:
        - notify_entity
```

{% configuration %}
exclude:
  description: 您想要排除的通知实体列表。
  required: false
  type: list
include:
  description: 您想要包含的通知实体列表。
  required: false
  type: list
message:
  description: 消息模板。
  required: false
  type: template
{% endconfiguration %}

```yaml
# Example configuration, with a message template.
homeassistant:
  auth_mfa_modules:
    - type: totp
      name: "Authenticator app"
    - type: notify
      message: "I almost forget, to get into my clubhouse, you need to say {}"
```

重启 Home Assistant 后，前往 {% my profile_security title="**用户资料** > **安全**" %}。在**多因素认证模块**部分的 **Notify one-time password** 下，选择**启用**。

尝试退出登录，然后重新登录。系统会要求您输入发送到您的通知实体（entity）的六位一次性密码。输入该密码即可登录。

如果验证失败，将重新发送一个新的一次性密码。

{% note %}
Notify MFA 模块无法判断一次性密码是否成功送达。如果您没有收到通知，将无法登录。
{% endnote %}

#### 禁用 MFA notify

禁用 MFA notify 只会影响您的 Home Assistant 用户账户。同一 Home Assistant 实例上的其他用户不受影响。

1. 确保您仍然可以使用密码以及账户中将保持启用的任何其他 MFA 方式登录。
2. 前往 {% my profile_security title="**用户资料** > **安全**" %}，在 **Notify one-time password** 下，选择**禁用**。

#### 移除 MFA notify

移除 MFA notify 会使此 MFA 选项对 Home Assistant 实例上的所有用户不可用。

1. 确保所有受影响的用户仍然可以使用其密码以及账户中将保持启用的任何其他 MFA 方式登录。
2. 从 `configuration.yaml` 的 `auth_mfa_modules` 中移除 Notify MFA 条目，然后重启 Home Assistant。

## 视频教程

本视频教程逐步讲解如何在 Home Assistant 中设置多因素认证。

<lite-youtube videoid="FW0iO5YKF6I" videotitle="How To Set Up Multi-Factor Authentication in Home Assistant" posterquality="maxresdefault"></lite-youtube>
