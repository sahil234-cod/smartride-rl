import numpy as np


class TaxiEnv:

    def __init__(self):

        self.grid_size = 10
        self.goal = [9, 9]
        self.state = [0, 0]

    def reset(self):

        self.state = [
            np.random.randint(0, self.grid_size),
            np.random.randint(0, self.grid_size)
        ]

        return self.state

    def step(self, action):

        x, y = self.state

        # ACTIONS
        # 0 = UP
        # 1 = DOWN
        # 2 = LEFT
        # 3 = RIGHT

        if action == 0:
            x -= 1

        elif action == 1:
            x += 1

        elif action == 2:
            y -= 1

        elif action == 3:
            y += 1

        # KEEP INSIDE GRID
        x = max(0, min(x, self.grid_size - 1))
        y = max(0, min(y, self.grid_size - 1))

        self.state = [x, y]

        # REWARD SYSTEM
        if self.state == self.goal:
            reward = 100
            done = True
        else:
            reward = -1
            done = False

        return self.state, reward, done