import pandas as pd
import os

# UNSW-NB15 has 49 features — these are the key ones we use
CATEGORICAL_COLS = ['proto', 'service', 'state']
TARGET_COL = 'attack_cat'   # 9 attack categories
BINARY_COL = 'label'        # 0=Normal, 1=Attack

def load_dataset(train_path='data/raw/UNSW_NB15_training-set.csv',
                 test_path='data/raw/UNSW_NB15_testing-set.csv'):
    """Load and merge UNSW-NB15 training and test sets."""
    if not os.path.exists(train_path):
        raise FileNotFoundError(f'Training file not found: {train_path}')
    train = pd.read_csv(train_path)
    test  = pd.read_csv(test_path)
    df = pd.concat([train, test], ignore_index=True)
    print(f'Total records: {len(df):,}')
    print(f'Attack category distribution:')
    print(df[TARGET_COL].value_counts())
    return df
