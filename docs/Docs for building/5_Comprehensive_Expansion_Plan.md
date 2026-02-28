# Comprehensive Expansion Plan

To fulfill the vision of a complete, premium Socratic Launchpad for the Hackathon, we will implement the following advanced features that were previously missing.

## What Was Missing
The original setup was a basic Launchpad evaluating standard variables (name, supply, tax). It lacked:
1. **User Registration / Dashboard**: Users couldn't manage their profile or see previously launched tokens.
2. **Progressive Liquidity Unlock (PLU)**: A safer alternative to standard vesting, where tokens unlock linearly over time or based on market capitalization targets.
3. **Automated Market Making (AMM) Customization**: The ability to define initial pool liquidity paired with native tokens (e.g., adding 10 BNB to the liquidity pool via the Launchpad Smart Contract, automating PancakeSwap pool creation).
4. **Al Token Pre-configurations**: The option for founders to deploy "AI-Native" tokens (like a `Claude` or `Grok` integration where the token has built-in smart functionality extending into AI agents).
5. **Post-Launch Growth Tools**: A dashboard showing token performance, holder counts, or allowing users to run AI-driven marketing campaigns directly from the DApp.

## Execution Timeline & Plan

### Phase 1: Smart Contract Upgrades
- Update `SocraticToken.sol` to support:
  - **PLU Mechanisms (Time-based or Milestone-based unlocks)**. Instead of assigning `totalSupply` fully, the contract locks developer tokens, allowing `claim()` linear unlocking based on blocks or timestamps.
- Update `LaunchpadFactory.sol` to handle:
  - **AMM Router Integration** (e.g., passing PancakeSwap Router on opBNB). The Factory accepts an initial BNB deposit directly into the launch transaction to instantly seed liquidity.
  - Adding AI Agent endpoints as metadata URIs directly inside the deployed token (making it an "AI Token").

### Phase 2: User Onboarding & Registration
- Build an onboarding flow before the chat.
  - Wallet connection mapping to an off-chain or on-chain Profile.
  - Registration asks for their "Founder Persona" to tune the Agents' difficulty level.

### Phase 3: Enhancing the Socratic Chat
- Teach the AI Agents to negotiate **PLU** and **AMM setups**.
  - The Economist will demand a 1-year PLU for deep liquidity.
  - The Auditor will check the AMM router and LP pair lock to verify it cannot be rugged.
  - The UI will reflect these new parameters dynamically as sliders next to the chat.
- Add an "AI Mode Token" checkbox, letting users deploy tokens that natively contain functionality linked to new chatbots like Claude.

### Phase 4: Post-Launch Dashboard
- Build `/dashboard`.
- List deployed tokens.
- Add components showing PLU unlocking progress and liquidity pool stats.
- Add "Growth Tools": A section prompting Gemini to auto-generate a Twitter thread promoting the new token using its on-chain metrics.
