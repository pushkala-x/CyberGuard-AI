import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder, StandardScaler
import joblib
import os

CATEGORICAL_COLS = ['proto', 'service', 'state']
DROP_COLS = ['id', 'attack_cat']  # drop ID; keep label separately

def preprocess(df):
    """Full preprocessing pipeline for UNSW-NB15 dataset."""
    df = df.copy()
    # Drop ID column
    df = df.drop(columns=[c for c in DROP_COLS if c in df.columns], errors='ignore')
    # Replace infinite values
    df = df.replace([np.inf, -np.inf], np.nan)
    # Drop rows with NaN
    df = df.dropna()
    # Remove duplicates
    df = df.drop_duplicates()
    # Encode categorical columns
    encoders = {}
    for col in CATEGORICAL_COLS:
        if col in df.columns:
            le = LabelEncoder()
            df[col] = le.fit_transform(df[col].astype(str))
            encoders[col] = le
    # Save encoders
    os.makedirs('models', exist_ok=True)
    joblib.dump(encoders, 'models/label_encoders.pkl')
    print(f'Preprocessed shape: {df.shape}')
    return df, encoders

def scale_features(X_train, X_test):
    """Fit scaler on train, transform both train and test."""
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled  = scaler.transform(X_test)
    joblib.dump(scaler, 'models/scaler.pkl')
    return X_train_scaled, X_test_scaled, scaler
