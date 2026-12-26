from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import json

# LOAD Q TABLE
q_table = np.load("q_table.npy")

app = FastAPI()

# ENABLE CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# LOAD ANALYTICS
def load_analytics():

    with open("analytics.json", "r") as file:

        return json.load(file)

# ROOT ROUTE
@app.get("/")
def home():

    return {
        "message": "SmartRide RL Backend Running"
    }

# AI PREDICTION ROUTE
@app.post("/predict")
def predict(data: dict):

    x = data["x"]
    y = data["y"]

    # GET BEST ACTION
    action = int(np.argmax(q_table[x, y]))

    return {
        "action": action
    }

# REAL AI ANALYTICS ROUTE
@app.get("/analytics")
def analytics():

    data = load_analytics()

    reward_history = data["reward_history"]

    latest_reward = reward_history[-1]

    max_reward = max(reward_history)

    avg_reward = round(
        sum(reward_history) / len(reward_history),
        2
    )

    # AI EFFICIENCY SCORE
    efficiency = min(
        100,
        int((avg_reward / 50) * 100)
    )

    # LEARNING PROGRESS
    learning_progress = min(
        100,
        int(
            (
                1 -
                data["final_epsilon"]
            ) * 100
        )
    )

    return {

        "episodes": data["episodes"],

        "learning_rate":
            data["learning_rate"],

        "discount_factor":
            data["discount_factor"],

        "epsilon":
            data["final_epsilon"],

        "learning_progress":
            learning_progress,

        "efficiency":
            efficiency,

        "latest_reward":
            latest_reward,

        "max_reward":
            max_reward,

        "average_reward":
            avg_reward,

        "reward_history":
            reward_history[-20:],

        "loss_history":
            data["loss_history"][-20:],

        "epsilon_history":
            data["epsilon_history"][-20:]
    }