import numpy as np
from env import TaxiEnv
import json

# CREATE ENVIRONMENT
env = TaxiEnv()

# Q TABLE
q_table = np.zeros((10, 10, 4))

# HYPERPARAMETERS
episodes = 1000
learning_rate = 0.1
discount_factor = 0.95

# DYNAMIC EPSILON
epsilon = 1.0
epsilon_decay = 0.995
min_epsilon = 0.01

# ANALYTICS STORAGE
reward_history = []
loss_history = []
epsilon_history = []

# TRAINING LOOP
for episode in range(episodes):

    state = env.reset()

    done = False

    total_reward = 0

    steps = 0

    episode_loss = 0

    while not done and steps < 200:

        x, y = state

        # EPSILON GREEDY POLICY
        if np.random.random() < epsilon:

            action = np.random.randint(0, 4)

        else:

            action = np.argmax(q_table[x, y])

        # TAKE ACTION
        next_state, reward, done = env.step(action)

        nx, ny = next_state

        # CURRENT Q VALUE
        old_value = q_table[x, y, action]

        # BEST FUTURE VALUE
        next_max = np.max(q_table[nx, ny])

        # TARGET VALUE
        target = reward + discount_factor * next_max

        # LOSS
        loss = abs(target - old_value)

        # Q UPDATE
        new_value = old_value + learning_rate * (
            target - old_value
        )

        q_table[x, y, action] = new_value

        # TRACKING
        total_reward += reward
        episode_loss += loss

        # MOVE
        state = next_state

        steps += 1

    # EPSILON DECAY
    epsilon = max(
        min_epsilon,
        epsilon * epsilon_decay
    )

    # SAVE ANALYTICS
    reward_history.append(total_reward)

    loss_history.append(round(float(episode_loss), 2))

    epsilon_history.append(round(float(epsilon), 4))

    # LOGGING
    if episode % 100 == 0:

        print(f"Episode: {episode}")
        print(f"Reward: {total_reward}")
        print(f"Epsilon: {epsilon:.4f}")
        print(f"Loss: {episode_loss:.2f}")
        print("---------------------")

# SAVE Q TABLE
np.save("q_table.npy", q_table)

# SAVE ANALYTICS
analytics = {

    "episodes": episodes,

    "final_epsilon": float(epsilon),

    "reward_history": reward_history,

    "loss_history": loss_history,

    "epsilon_history": epsilon_history,

    "learning_rate": learning_rate,

    "discount_factor": discount_factor
}

with open("analytics.json", "w") as file:

    json.dump(analytics, file)

print("Training Complete")
print("Q-table saved successfully")
print("Analytics saved successfully")