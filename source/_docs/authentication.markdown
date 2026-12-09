---
title: "Authentication"
description: "Home Assistant 用户账户、Nabu Casa 账户、登录界面与密码管理概述。"

related:
  - docs: /docs/configuration/user-configuration/
    title: 人员与用户配置
  - docs: /docs/authentication/multi-factor-auth/
    title: 多重身份认证
  - docs: /docs/authentication/providers/
    title: 认证提供者
  - docs: /docs/locked_out/
    title: 我被锁在外面了！
---

身份认证系统用于保护对 Home Assistant 的访问。

## Home Assistant account and Nabu Casa account

Home Assistant uses two separate accounts, each with its own password:

- Your Home Assistant user account signs you in to Home Assistant itself. You get it during [onboarding](/home-assistant/getting-started/onboarding/), or an administrator adds you under [People](/home-assistant/docs/configuration/user-configuration/). It has a username, not an email address. You use it on the Home Assistant login screen, whether you connect at home, through a remote URL (including your Home Assistant Link URL), or in the [Home Assistant Companion app](https://companion.home-assistant.io/docs/getting_started/).
- Your Nabu Casa account is optional. You only need it for [Home Assistant Link](/home-assistant/link/), and you create it when you start a free trial. It uses an email address. You use it to sign in under {% my link title="**Settings** > **Home Assistant Link**" %}, to restore a Home Assistant Link backup during onboarding, and on the Nabu Casa account page. You never use it on the Home Assistant login screen.

If you use a password manager, save the two accounts as separate entries.

## Login screen

When you open Home Assistant, the login screen usually asks for your **Username** and **Password**.
This is your Home Assistant user account, not your Nabu Casa account.
If you forgot your username or password, select **Forgot password?** on the login screen, or refer to [I'm locked out!](/home-assistant/docs/locked_out/#forgot-username).

<img src='/home-assistant/images/docs/authentication/login-outside-local-network.png' alt='Screenshot of the login screen, when logging in from outside the local network' style='border: 0;box-shadow: none;'>

有关用户账户的信息，例如添加人员、管理用户以及更改显示名称或用户名，请参阅[用户配置](/home-assistant/docs/configuration/user-configuration/)。

## 管理账户访问

你的密码是通往你家的钥匙，因此请选择一个强且唯一的密码。当你从本地网络之外访问 Home Assistant 时，这一点更加重要，因为其他人也可能尝试登录。为了获得额外保护，你还可以开启[多重身份认证](/home-assistant/docs/authentication/multi-factor-auth/)。

你可以在自己的账户资料中管理登录方式。

要打开它，请前往 {% my profile_security title="**User profile** > **Security**" %}。这些设置仅影响你自己的账户。

在 **Security** 页面上，你可以：

- [更改你的账户密码](#changing-your-account-password)。
- 开启或关闭[多重身份认证](/home-assistant/docs/authentication/multi-factor-auth/)，以获得额外的安全级别。
- 管理你的 **Refresh tokens**。每次从设备登录时都会创建一个刷新令牌（refresh token）。删除某个令牌可强制该设备退出登录。
  - 未使用的刷新令牌会被自动移除。如果一个刷新令牌在 90 天内未被用于登录，则被视为未使用。如果你需要一个永久令牌，我们建议改用[长期访问令牌](https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens)。
- 创建[长期访问令牌](https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens)，以便脚本和应用能够安全地与 Home Assistant 交互。
  每个令牌都会显示其创建时间，以及（如果可用）上次使用的时间和 IP 地址。
  这有助于你找到不再需要的令牌，从而将其删除。

除了上述设置之外，管理员还可以启用 IP 封禁以防止暴力破解攻击，方法是前往 {% my network title="**Settings** > **System** > **Network** > **HTTP server** > **IP banning**" %}。


## 更改你的账户密码

要更改你自己账户的密码：

1. 前往 {% my profile_security title="**User profile** > **Security**" %}。
2. 在 **Change password** 卡片中，输入你的 **Current password**。
3. 输入你的 **New password**，然后在 **Confirm new password** 下再次输入。
4. 选择 **Submit**。
5. Home Assistant 会询问你是否要退出所有其他会话。选择 **Yes** 可强制所有其他设备使用新密码重新登录，或选择 **No** 保持它们保持登录状态。

## 其他认证方式

Home Assistant 提供了多种认证方式。请参阅 [Auth providers](/home-assistant/docs/authentication/providers/) 部分。

## 故障排除

### 忘记用户名或密码

如果你无法再登录，或者忘记了用户名或密码，请参阅[帮助，我被锁在外面了！](/home-assistant/docs/locked_out/)。

### 来自 `127.0.0.1` 的认证失败

如果你看到来自 `127.0.0.1` 的认证失败，并且你正在使用 `nmap` 设备追踪器，你应该[将 Home Assistant 的 IP 排除在扫描之外](/home-assistant/integrations/nmap_tracker#exclude)。

### Bearer token 警告

在新的认证系统下，当提供了[旧版 API 密码](/home-assistant/docs/authentication/providers/#legacy-api-password)但未在 Home Assistant 中配置时，你会看到以下警告被记录：

```txt
WARNING (MainThread) [homeassistant.components.http.auth] You need to use a bearer token to access /blah/blah from 192.0.2.4
```

如果你看到此信息，你需要在 `http:` 配置中添加一个 [`api_password`](/home-assistant/integrations/http/#api_password)。

### Bearer token 信息性消息

如果你看到以下内容，这是给集成开发者的消息，告诉他们需要更新其向 Home Assistant 认证的方式。作为最终用户，你无需执行任何操作：

```txt
INFO (MainThread) [homeassistant.components.http.auth] You need to use a bearer token to access /blah/blah from 192.0.2.4
```

### 丢失所有者密码

如果你丢失了与所有者账户关联的密码，你需要[启动新的引导流程](/home-assistant/docs/locked_out/#to-prepare-the-system-to-start-a-new-onboarding-process)。

### 错误：无效的客户端 ID 或重定向 URL

<img src='/home-assistant/images/docs/authentication/error-invalid-client-id.png' alt='Screenshot of Error: invalid client id or redirect url'>

你必须使用域名而非 IP 地址来远程访问 Home Assistant，否则你会在登录表单上收到 `Error: invalid client id or redirect url` 错误。不过，你可以在家庭网络中使用 IP 地址访问 Home Assistant。

这是因为只有当你的 IP 地址是内部网络地址（例如 `192.168.0.1`）或回环地址（例如 `127.0.0.1`）时，我们才允许使用 IP 地址作为客户端 ID。

如果你的 Home Assistant 实例没有有效的域名，你可以修改计算机上的 `hosts` 文件来伪造一个。
在 Linux 上，编辑 `/etc/hosts` 文件，并添加以下条目：

```text
12.34.56.78 homeassistant.home
```

将 `12.34.56.78` 替换为你 Home Assistant 的公网 IP 地址。

这将允许你通过 `http://homeassistant.home:8123/` 打开 Home Assistant。

### 卡在加载数据界面

某些广告拦截软件（例如 Wipr）也会拦截 WebSockets。如果你卡在 Loading data 界面，请尝试禁用你的广告拦截器。
